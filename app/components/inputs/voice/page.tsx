import { VoiceInput } from "@/components/examples/inputs/voice-input"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Mic, MicOff, Send } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function VoiceInput() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [audioLevels, setAudioLevels] = useState<number[]>(Array(10).fill(0))
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined" && "SpeechRecognition" in window || "webkitSpeechRecognition" in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = ""
        let finalTranscript = ""

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }

        setTranscript(finalTranscript || interimTranscript)
      }

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error)
        stopListening()
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      stopAudioAnalysis()
    }
  }, [])

  const startListening = async () => {
    try {
      if (recognitionRef.current) {
        await setupAudioAnalysis()
        recognitionRef.current.start()
        setIsListening(true)
      }
    } catch (error) {
      console.error("Error starting speech recognition:", error)
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    stopAudioAnalysis()
    setIsListening(false)
  }

  const setupAudioAnalysis = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      analyserRef.current = audioContextRef.current.createAnalyser()
      analyserRef.current.fftSize = 32
      
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream)
      microphoneRef.current.connect(analyserRef.current)
      
      updateAudioLevels()
    } catch (error) {
      console.error("Error accessing microphone:", error)
    }
  }

  const stopAudioAnalysis = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
    
    if (microphoneRef.current) {
      microphoneRef.current.disconnect()
      microphoneRef.current = null
    }
    
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close()
      audioContextRef.current = null
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    
    setAudioLevels(Array(10).fill(0))
  }

  const updateAudioLevels = () => {
    if (!analyserRef.current || !audioContextRef.current) return
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(dataArray)
    
    // Calculate average volume level (0-255)
    const average = dataArray.reduce((acc, val) => acc + val, 0) / dataArray.length
    
    // Normalize to 0-1 range
    const normalizedValue = average / 255
    
    // Update audio levels array with new value at the end
    setAudioLevels(prev => [...prev.slice(1), normalizedValue])
    
    animationFrameRef.current = requestAnimationFrame(updateAudioLevels)
  }

  const toggleListening = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  const handleSubmit = () => {
    if (transcript) {
      alert(\`Submitted: \${transcript}\`)
      setTranscript("")
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="p-4 bg-background rounded-xl border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium">Voice Input</h3>
          <Button
            variant={isListening ? "destructive" : "outline"}
            size="icon"
            onClick={toggleListening}
            className="h-10 w-10 rounded-full"
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            <span className="sr-only">
              {isListening ? "Stop listening" : "Start listening"}
            </span>
          </Button>
        </div>

        {/* Voice visualization */}
        <div className="h-12 flex items-center justify-center gap-1 mb-4">
          {audioLevels.map((level, index) => (
            <motion.div
              key={index}
              className="w-2 bg-primary rounded-full"
              animate={{
                height: isListening ? \`\${Math.max(4, level * 48)}px\` : "4px",
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 10,
              }}
            />
          ))}
        </div>

        <div className="relative">
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder={isListening ? "Listening..." : "Press the microphone button to start..."}
            className="w-full h-24 p-3 pr-12 rounded-md border border-border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <Button
            size="icon"
            onClick={handleSubmit}
            disabled={!transcript}
            className="absolute right-2 bottom-2 h-8 w-8"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </div>

        <p className="mt-2 text-xs text-muted-foreground">
          {typeof window !== "undefined" && !("SpeechRecognition" in window || "webkitSpeechRecognition" in window)
            ? "Speech recognition is not supported in your browser."
            : isListening
            ? "Speak now..."
            : "Click the microphone button to start speaking."}
        </p>
      </div>
    </div>
  )
}`

export default function VoiceInputPage() {
  return (
    <ComponentDetail
      title="Voice Input"
      description="A speech recognition component with audio visualization and text transcription."
      component={<VoiceInput />}
      code={code}
      usage="Use this component to enable voice input in your application, providing an accessible alternative to typing and enhancing the user experience with visual audio feedback."
    />
  )
}
