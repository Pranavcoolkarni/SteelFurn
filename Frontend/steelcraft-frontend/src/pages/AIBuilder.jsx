import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../data/mockData';
import { 
  IconWand, IconAlertCircle, IconCircleCheck, 
  IconSend, IconRefresh, IconLoader2 
} from '@tabler/icons-react';

const AIBuilder = () => {
  const navigate = useNavigate();
  
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const examplePrompts = [
    "Steel almirah 3-door mirror matte black", 
    "L-shaped office desk cable management", 
    "School furniture set 30 students", 
    "Warehouse rack 6-tier heavy duty"
  ];

  // Simulated API Call - Replace with call to your Spring Boot Backend
  const mockGenerateAPI = async (userPrompt) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate a random failure for demonstration purposes
        if (Math.random() < 0.1) {
          reject(new Error("AI service timeout. Please try again."));
        } else {
          resolve({
            name: "AI Custom " + userPrompt.split(" ").slice(0, 2).join(" ").replace(/[^a-zA-Z0-9 ]/g, ""),
            category: "Custom Design",
            description: `A precision-engineered custom steel piece based on: "${userPrompt}". Optimized for durability and modern aesthetics.`,
            dimensions: '72"×36"×20"',
            materials: ["CRCA Steel 0.8mm", "Premium Powder Coat"],
            colors: ["Matte Black", "Graphite", "Custom"],
            features: ["Soft-close mechanism", "Anti-rust treatment", "Adjustable layout"],
            estimatedMin: 18000,
            estimatedMax: 26000,
            productionWeeks: "3-4",
            warranty: "5 Years"
          });
        }
      }, 2500); // 2.5 second simulated delay
    });
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isLoading) return;
    
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      // TODO: Replace with your Spring Boot API endpoint:
      // const response = await fetch('/api/ai/generate', { method: 'POST', body: JSON.stringify({ prompt }) });
      // const data = await response.json();
      const data = await mockGenerateAPI(prompt);
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not generate design. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-[up_0.28s_ease]">
      
      {/* Hero Section */}
      <div className="bg-dk px-5 py-11 md:py-16 relative overflow-hidden">
        <div className="max-w-[640px] mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-ac/15 border border-ac/35 text-ac2 text-[11px] font-bold px-3 py-1 rounded-full tracking-[0.07em] uppercase mb-4">
            <IconWand size={12} /> AI-Powered Design
          </div>
          <h1 className="text-[1.8rem] md:text-[2.8rem] font-black text-white leading-[1.1] tracking-tight mb-3">
            Custom Furniture<br/><em className="text-ac2 not-italic">Builder</em>
          </h1>
          <p className="text-white/60 text-[14px] md:text-base leading-relaxed">
            Describe your furniture — AI designs it instantly with specs and pricing.
          </p>
        </div>
      </div>

      <div className="max-w-[700px] mx-auto px-4 md:px-6 py-7">
        
        {/* Prompt Input Container */}
        <div className="bg-sf border-[1.5px] border-br rounded-[18px] p-4 md:p-6 mb-4 shadow-sm">
          <label className="text-[14.5px] font-bold text-tx block mb-2.5">
            Describe Your Furniture
          </label>
          <textarea 
            className="w-full p-3 border-[1.5px] border-br rounded-xl text-[14px] bg-sf text-tx outline-none leading-relaxed transition-colors min-h-[100px] focus:border-dk resize-none"
            placeholder="e.g. A steel almirah with 3 doors, mirror panel, matte black finish..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
          ></textarea>
          
          <div className="my-3">
            <div className="text-[10.5px] text-tx3 font-bold uppercase tracking-[0.07em] mb-1.5">
              Try an example
            </div>
            <div className="flex flex-wrap gap-1.5">
              {examplePrompts.map((ex, idx) => (
                <button 
                  key={idx}
                  onClick={() => setPrompt(ex)}
                  disabled={isLoading}
                  className="text-[11.5px] px-3 py-1.5 bg-bg2 border-[1.5px] border-br rounded-full text-tx2 cursor-pointer transition-all text-left hover:bg-dk hover:text-white hover:border-dk disabled:opacity-50"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className={`w-full mt-1.5 border-none rounded-xl p-3 text-[14.5px] font-bold flex items-center justify-center gap-2 transition-all 
              ${isLoading || !prompt.trim() ? 'bg-dk/60 text-white/70 cursor-not-allowed' : 'bg-dk hover:bg-dk2 text-white'}`}
          >
            {isLoading ? (
              <><IconLoader2 size={18} className="animate-spin" /> Designing...</>
            ) : (
              <><IconWand size={18} /> Generate Design</>
            )}
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-[#FEF2F2] border-[1.5px] border-[#FECACA] rounded-[13px] p-3.5 text-[13.5px] text-[#991B1B] flex gap-2.5 mb-3.5 items-start">
            <IconAlertCircle size={19} className="shrink-0 mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Result Card */}
        {result && !isLoading && (
          <div className="bg-sf border-[1.5px] border-br rounded-[18px] p-4 md:p-6 animate-[up_0.35s_ease] shadow-sm">
            
            <div className="h-[175px] rounded-[14px] flex items-center justify-center relative mb-5 bg-[#1B3A5E]">
              <IconWand size={62} className="text-white/20" />
              <span className="absolute top-3 right-3 bg-[#FEF3C7] text-[#92610A] text-[10.5px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                ✨ AI Generated
              </span>
            </div>
            
            <h2 className="text-[19px] font-black text-tx mb-1">{result.name}</h2>
            <p className="text-[13.5px] text-tx2 leading-[1.7] mb-4">
              {result.description}
            </p>
            
            <div className="grid grid-cols-3 gap-2 mb-3.5">
              {[
                ["Dimensions", result.dimensions || "—"],
                ["Production", `${result.productionWeeks || "?"} weeks`],
                ["Warranty", result.warranty || "—"]
              ].map(([k, v], idx) => (
                <div key={idx} className="bg-bg2 rounded-xl p-2.5 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-tx3">{k}</div>
                  <div className="text-[13px] font-bold text-tx mt-0.5">{v}</div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-tx mb-1.5">Materials</div>
                {result.materials?.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[12.5px] text-tx2 py-0.5">
                    <IconCircleCheck size={14} className="text-gr shrink-0" /> {m}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-tx mb-1.5">Colors</div>
                <div className="flex flex-wrap gap-1.5">
                  {result.colors?.map((c, idx) => (
                    <span key={idx} className="text-[11.5px] bg-bg2 border-[1.5px] border-br rounded-full px-2.5 py-1 text-tx2">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-dk rounded-[13px] px-[18px] py-4 flex justify-between items-center flex-wrap gap-3">
              <div>
                <div className="text-white/50 text-[12px] mb-0.5 font-medium">Estimated Range</div>
                <div className="text-white text-[20px] font-black">
                  {formatCurrency(result.estimatedMin)} – {formatCurrency(result.estimatedMax)}
                </div>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <button 
                  onClick={() => navigate('/wholesale')}
                  className="flex-1 md:flex-none bg-ac hover:bg-ac2 text-white border-none rounded-xl px-4 py-2.5 text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <IconSend size={15} /> Get Quote
                </button>
                <button 
                  onClick={() => { setPrompt(''); setResult(null); }}
                  className="bg-white/10 hover:bg-white/20 border-[1.5px] border-white/20 text-white rounded-xl px-3 py-2.5 text-[13px] font-semibold flex items-center gap-1 transition-colors"
                >
                  <IconRefresh size={15} /> New
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default AIBuilder;