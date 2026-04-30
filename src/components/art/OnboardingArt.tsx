import { memo } from "react";
import Svg, { Defs, RadialGradient, Stop, Circle, Ellipse, Path, Rect, G, Line, Text, Polygon, Polyline } from "react-native-svg";

interface Props { accent?: string }

export const MosqueArt = memo(function MosqueArt({ accent = "currentColor" }: Props) {
  return (
    <Svg viewBox="0 0 320 260" width="100%" height="260">
      <Defs>
        <RadialGradient id="mosqueGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={accent} stopOpacity="0.5"/><Stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </RadialGradient>
      </Defs>
      {[[30,20],[80,10],[250,30],[290,15],[150,5],[200,25],[60,50]].map(([x,y],i)=>(
        <Circle key={i} cx={x} cy={y} r={i%2===0?1.4:0.9} fill={accent} opacity={0.7}/>
      ))}
      <Circle cx="260" cy="55" r="50" fill="url(#mosqueGlow)"/>
      <Circle cx="260" cy="55" r="26" fill="#e8eef8" opacity="0.92"/>
      <Circle cx="272" cy="48" r="22" fill="#FAFAF8" opacity="0.55"/>
      <Ellipse cx="160" cy="245" rx="170" ry="20" fill={accent} opacity="0.06"/>
      <Path d="M110 145 Q110 85 160 85 Q210 85 210 145 Z" fill={accent} opacity="0.2"/>
      <Path d="M110 145 Q110 85 160 85 Q210 85 210 145 Z" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.6"/>
      <Rect x="110" y="145" width="100" height="80" fill={accent} opacity="0.12"/>
      <Rect x="110" y="145" width="100" height="80" fill="none" stroke={accent} strokeWidth="1" opacity="0.4"/>
      {[130,155,180].map((x,i)=>(
        <G key={i}>
          <Rect x={x} y="175" width="15" height="25" rx="7" fill={accent} opacity="0.18"/>
          <Rect x={x} y="175" width="15" height="25" rx="7" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.5"/>
        </G>
      ))}
      <Rect x="82" y="115" width="18" height="110" fill={accent} opacity="0.12"/>
      <Rect x="82" y="115" width="18" height="110" fill="none" stroke={accent} strokeWidth="1" opacity="0.4"/>
      <Path d="M82 115 Q91 90 100 115 Z" fill={accent} opacity="0.25"/>
      <Line x1="91" y1="90" x2="91" y2="72" stroke={accent} strokeWidth="1.5" opacity="0.7"/>
      <Circle cx="91" cy="68" r="6" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8"/>
      <Rect x="220" y="115" width="18" height="110" fill={accent} opacity="0.12"/>
      <Rect x="220" y="115" width="18" height="110" fill="none" stroke={accent} strokeWidth="1" opacity="0.4"/>
      <Path d="M220 115 Q229 90 238 115 Z" fill={accent} opacity="0.25"/>
      <Line x1="229" y1="90" x2="229" y2="72" stroke={accent} strokeWidth="1.5" opacity="0.7"/>
      <Circle cx="229" cy="68" r="6" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8"/>
      {Array.from({length:12},(_,i)=>{
        const a=(i*30*Math.PI)/180;
        return <Line key={i} x1={160+Math.cos(a)*55} y1={100+Math.sin(a)*55} x2={160+Math.cos(a)*65} y2={100+Math.sin(a)*65} stroke={accent} strokeWidth="0.8" opacity="0.3"/>;
      })}
      <Circle cx="160" cy="100" r="55" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.25"/>
    </Svg>
  );
});

export const QuranArt = memo(function QuranArt({ accent = "currentColor" }: Props) {
  return (
    <Svg viewBox="0 0 320 260" width="100%" height="260">
      <Defs>
        <RadialGradient id="qGl" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={accent} stopOpacity="0.3"/><Stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </RadialGradient>
      </Defs>
      <Circle cx="160" cy="120" r="100" fill="url(#qGl)"/>
      <Path d="M80 70 L160 80 L240 70 L240 190 L160 200 L80 190 Z" fill={accent} opacity="0.1"/>
      <Path d="M80 70 L160 80 L160 200 L80 190 Z" fill={accent} opacity="0.14"/>
      <Path d="M160 80 L240 70 L240 190 L160 200 Z" fill={accent} opacity="0.10"/>
      <Line x1="160" y1="80" x2="160" y2="200" stroke={accent} strokeWidth="2" opacity="0.5"/>
      <Rect x="158" y="80" width="4" height="120" fill={accent} opacity="0.45"/>
      {[105,118,131,144,157,170].map((y,i)=>(
        <Rect key={i} x={i%2===0?95:170} y={y} width="55" height="3" rx="1.5" fill={accent} opacity="0.28"/>
      ))}
      <Text x="160" y="100" textAnchor="middle" fill={accent} fontSize="18" opacity="0.7" fontFamily="serif">﷽</Text>
      {[[88,78],[232,78],[88,182],[232,182]].map(([x,y],i)=>(
        <G key={i}>
          <Circle cx={x} cy={y} r="4" fill={accent} opacity="0.35"/>
          <Circle cx={x} cy={y} r="7" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.25"/>
        </G>
      ))}
      {Array.from({length:16},(_,i)=>{
        const a=(i*22.5*Math.PI)/180;
        return <Line key={i} x1={160+Math.cos(a)*75} y1={130+Math.sin(a)*75} x2={160+Math.cos(a)*105} y2={130+Math.sin(a)*105} stroke={accent} strokeWidth="0.6" opacity="0.18"/>;
      })}
    </Svg>
  );
});

export const WellnessArt = memo(function WellnessArt({ accent = "currentColor" }: Props) {
  return (
    <Svg viewBox="0 0 320 260" width="100%" height="260">
      <Defs>
        <RadialGradient id="wGl" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={accent} stopOpacity="0.25"/><Stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </RadialGradient>
      </Defs>
      <Circle cx="160" cy="120" r="110" fill="url(#wGl)"/>
      {Array.from({length:8},(_,i)=>{
        const a=(i*45*Math.PI)/180;
        const cx=160+Math.cos(a)*55, cy=120+Math.sin(a)*55;
        return <Ellipse key={i} cx={cx} cy={cy} rx="22" ry="10" transform={`rotate(${i*45} ${cx} ${cy})`} fill={accent} opacity="0.14" stroke={accent} strokeWidth="0.8" strokeOpacity="0.45"/>;
      })}
      <Path d="M160 148 C140 130 120 118 120 103 C120 91 130 82 140 82 C150 82 158 90 160 94 C162 90 170 82 180 82 C190 82 200 91 200 103 C200 118 180 130 160 148 Z"
        fill={accent} opacity="0.2" stroke={accent} strokeWidth="1.5" strokeOpacity="0.65"/>
      <Path d="M130 60 A35 35 0 1 1 130 90" stroke={accent} strokeWidth="2" fill="none" opacity="0.5"/>
      <Polyline points="60,180 90,180 105,150 120,210 135,165 150,180 180,180 195,165 210,185 240,185"
        stroke={accent} strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
});

export const HabitsArt = memo(function HabitsArt({ accent = "currentColor" }: Props) {
  return (
    <Svg viewBox="0 0 320 260" width="100%" height="260">
      <Defs>
        <RadialGradient id="hGl" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={accent} stopOpacity="0.25"/><Stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </RadialGradient>
      </Defs>
      <Circle cx="160" cy="120" r="100" fill="url(#hGl)"/>
      <Path d="M130 80 L190 80 L190 140 Q190 170 160 175 Q130 170 130 140 Z" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1.5" strokeOpacity="0.55"/>
      <Path d="M130 95 Q105 95 105 115 Q105 135 130 135" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.45"/>
      <Path d="M190 95 Q215 95 215 115 Q215 135 190 135" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.45"/>
      <Rect x="145" y="175" width="30" height="8" rx="2" fill={accent} opacity="0.35"/>
      <Rect x="135" y="183" width="50" height="6" rx="3" fill={accent} opacity="0.35"/>
      <Polygon points="160,100 164,112 177,112 167,120 171,132 160,124 149,132 153,120 143,112 156,112" fill={accent} opacity="0.4"/>
      {Array.from({length:7},(_,i)=>{
        const a=(i*51.4*Math.PI)/180;
        return <Circle key={i} cx={160+Math.cos(a)*90} cy={120+Math.sin(a)*90} r={i<5?3:2} fill={accent} opacity={i<5?0.75:0.3}/>;
      })}
    </Svg>
  );
});

export const FamilyArt = memo(function FamilyArt({ accent = "currentColor" }: Props) {
  return (
    <Svg viewBox="0 0 320 260" width="100%" height="260">
      <Defs>
        <RadialGradient id="fGl" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={accent} stopOpacity="0.25"/><Stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </RadialGradient>
      </Defs>
      <Circle cx="160" cy="130" r="110" fill="url(#fGl)"/>
      <Rect x="152" y="170" width="16" height="55" rx="5" fill={accent} opacity="0.3"/>
      <Circle cx="160" cy="140" r="50" fill={accent} opacity="0.14" stroke={accent} strokeWidth="1" strokeOpacity="0.35"/>
      <Circle cx="160" cy="115" r="38" fill={accent} opacity="0.16" stroke={accent} strokeWidth="1" strokeOpacity="0.4"/>
      <Circle cx="160" cy="93" r="26" fill={accent} opacity="0.2" stroke={accent} strokeWidth="1.2" strokeOpacity="0.5"/>
      {[120,155,185].map((x,i)=>(
        <G key={i}>
          <Circle cx={x} cy={215} r={i===1?7:5} fill={accent} opacity="0.4"/>
          <Rect x={x-(i===1?5:4)} y={i===1?222:220} width={i===1?10:8} height={i===1?18:14} rx="3" fill={accent} opacity="0.3"/>
        </G>
      ))}
      <Circle cx="245" cy="100" r="12" fill={accent} opacity="0.22" stroke={accent} strokeWidth="1" strokeOpacity="0.55"/>
      <Text x="245" y="105" textAnchor="middle" fill={accent} fontSize="11" opacity="0.7">$</Text>
      <Path d="M55 75 C50 65 38 62 35 72 C32 82 42 92 55 100 C68 92 78 82 75 72 C72 62 60 65 55 75Z" fill={accent} opacity="0.35"/>
    </Svg>
  );
});
