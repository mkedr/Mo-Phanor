// Optional text message opt-in for the guide and newsletter forms. It must stay unticked by default.
export function SmsConsent({ id, className = '' }: { id: string; className?: string }) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <input
        type="checkbox"
        id={id}
        name="smsConsent"
        value="yes"
        className="mt-0.5 w-5 h-5 shrink-0 rounded border-gray-300 text-[#2A9D8F] focus:ring-[#2A9D8F]"
      />
      <label htmlFor={id} className="text-xs text-gray-600 leading-relaxed cursor-pointer">
        <span className="font-semibold text-black">Text me too (optional).</span> I agree to receive text messages from Mo
        Phanor at the number above about my request, mortgage education and events. Up to 4 messages a month, plus
        appointment messages. Message and data rates may apply. Reply STOP to opt out or HELP for help. Agreeing is not
        required to get the guide, the newsletter or any service.
      </label>
    </div>
  )
}
