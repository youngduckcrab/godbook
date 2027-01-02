---
title: 약한 해와 반선형 방정식
summary: "꺾인 자료와 유계인 영역에서 두 번 미분할 수 없는 파동을 해로 부르는 두 가지 뜻을 정하고, 그 해의 에너지와 공명과 매끄러움을 본다. 이어서 힘이 해의 값으로 정해지는 반선형 방정식에서 짧은 시간의 해를 만들고, 에너지의 부호에 따라 해가 모든 시각에 있거나 유한한 시각에 폭발하는 것을 증명한다."
concepts:
  - weak-solutions-of-the-wave-equation-on-the-line
  - finite-energy-solutions-of-the-wave-equation
  - forced-finite-energy-solutions
  - regularity-of-finite-energy-solutions
  - semilinear-wave-equation-on-the-line
  - semilinear-wave-equation-in-space
  - global-solutions-of-a-defocusing-wave-equation
  - blow-up-of-semilinear-waves
---

앞 단원까지의 해는, 몇 조각으로 나누어서라도, 방정식에 나오는 이계도함수를 실제로 가진 함수였습니다. 손가락으로 당겼다 놓은 줄은 처음부터 꺾여 있어 그런 함수가 아닙니다. 또 지금까지의 외력은 미리 주어진 것이었지만, 실제의 힘은 줄이 어디에 있는지에 따라 달라지기도 합니다. 이 단원의 앞 절반은 해의 뜻을 넓히고, 뒤 절반은 방정식을 넓힙니다.

해의 뜻을 넓히는 방법은 둘입니다. [[weak-solutions-of-the-wave-equation-on-the-line|1차원의 약한 해]]는 직선 위의 연속함수를 다룹니다. 미분을 시험함수로 넘긴 조건이 네 점의 값을 견주는 평행사변형 등식과 같은 말이고, 그런 함수는 마주 보고 가는 두 파동의 합뿐입니다. [[finite-energy-solutions-of-the-wave-equation|유한 에너지 해]]는 경계를 붙잡은 유계인 영역을 다룹니다. 점마다의 값이 아니라 에너지가 유한하다는 것을 조건으로 삼고, 라플라시안의 고유함수마다 진동 하나씩을 풀어 해를 만듭니다. 이 단원에서 그냥 "약한 해"라 하지 않고 "연속인 약한 해"와 "유한 에너지 해"를 나누어 부르는 것은 두 뜻이 다른 상황을 위한 것이기 때문입니다. 구간에서 두 뜻이 어떻게 이어지는지는 둘째 항목이 말합니다.

고유함수로 나누는 방법은 [[forced-finite-energy-solutions|외력을 받는 유한 에너지 해와 공명]]에서도 그대로 통합니다. 외력이 에너지를 얼마나 늘릴 수 있는지, 감쇠가 있으면 얼마나 빨리 줄어드는지, 어떤 진동수로 흔들면 에너지가 한없이 커지는지가 모두 진동 하나의 계산으로 돌아갑니다. [[regularity-of-finite-energy-solutions|유한 에너지 해의 매끄러움]]은 이렇게 만든 해가 언제 다시 진짜 도함수를 가진 해인지 묻습니다. 자료가 충분히 매끄럽고 경계와 맞으면 그렇지만, 열방정식과 달리 시간이 흐른다고 거친 것이 매끄러워지지는 않습니다.

뒤 절반의 방정식은 $\partial_t\partial_tu = c^2\operatorname{lap} u + F(u)$입니다. 해의 뜻은 다시 두 번 연속미분가능한 해로 돌아갑니다. 힘이 해에 달려 있으므로 공식 하나로 풀 수 없고, 뒤아멜의 식을 되풀이하는 고정점 논법을 씁니다. [[semilinear-wave-equation-on-the-line|1차원]]에서는 달랑베르 식으로, [[semilinear-wave-equation-in-space|3차원]]에서는 지연 퍼텐셜로 짧은 시간의 해를 얻습니다. 비선형이어도 파동이 $c$보다 빨리 퍼지지 않는다는 것은 그대로입니다. 1차원의 정리는 한 가지를 더 알려 줍니다. 해가 유한한 시각까지만 있다면 그것은 값이 한없이 커지기 때문입니다.

그래서 마지막 물음은 값이 커지는지입니다. 두 항목이 반대되는 답을 줍니다. [[global-solutions-of-a-defocusing-wave-equation|힘이 되미는 방향이면]] 보존되는 에너지가 해의 크기를 눌러 1차원의 해가 모든 시각에 있습니다. [[blow-up-of-semilinear-waves|힘이 세제곱으로 밀어내면]] 매끄러운 자료에서도 해가 유한한 시각에 폭발할 수 있습니다. 세 차원에서 되미는 힘 $-u^3$의 해가 모든 시각에 있는지는 더 강한 어림이 필요하고, 이 강의에서는 증명하지 않습니다.
