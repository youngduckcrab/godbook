---
title: 유한 아벨군의 푸리에 해석
summary: 유한 아벨군의 지표로 푸리에 변환을 정하고 파스발 등식과 합성곱의 공식을 증명한다. 에너지와 일차방정식의 해의 개수를 푸리에 계수로 쓰고, 큰 계수를 갖는 지표의 수를 어림하며, 부분군과 구간의 계수를 계산한다.
concepts: [fourier-transform-on-finite-abelian-group, parseval-and-convolution-on-finite-abelian-group, energy-and-fourier-transform, counting-solutions-with-fourier-transform, large-spectrum, finite-fourier-examples]
---

집합 $A$에서 $x + y = 2z$인 세 원소를 찾는다고 합시다. $A$의 모양을 모르면 하나씩 맞추어 보는 수밖에 없을 것 같습니다. 그런데 해의 개수를 $A$의 모양이 아니라 몇 개의 복소수로 계산하는 방법이 있습니다. 이 단원은 그 방법을 유한 아벨군에서 세웁니다.

도구는 이미 갖고 있습니다. 유한 아벨군 $G$의 지표는 덧셈을 곱셈으로 바꾸는 함수이고, 원소의 개수만큼 있으며 서로 직교합니다. 함수 $f$와 지표를 곱해 더한 값들을 모은 것이 [[fourier-transform-on-finite-abelian-group|유한 아벨군 위의 푸리에 변환]]입니다. 역변환 공식이 있어 $f$를 잃지 않고, 법 $N$의 정수에서는 $1$의 $N$제곱근이 들어간 구체적인 합이 됩니다.

[[parseval-and-convolution-on-finite-abelian-group|파스발 등식과 합성곱]]이 이 단원의 두 기둥입니다. 합성곱은 $a + b = x$인 쌍을 세고, 푸리에 변환은 그것을 곱으로 바꿉니다. 파스발 등식은 계수의 제곱의 합을 정확히 알려 주므로 계수가 한꺼번에 커질 수 없게 막습니다.

두 기둥을 세는 문제에 씁니다. [[energy-and-fourier-transform|에너지]]는 계수의 네제곱의 합이 되고, 자명한 지표의 몫이 곧 평균에서 예상하는 값입니다. [[counting-solutions-with-fourier-transform|일차방정식의 해의 개수]]도 같은 모양의 합입니다. 원소의 개수가 홀수인 군에서 $x + y = 2z$를 보면, 자명하지 않은 계수가 모두 작을 때 해는 예상한 만큼 있습니다. 거꾸로 해가 예상보다 훨씬 적으면 자명하지 않은 큰 계수가 있고, 큰 계수는 $A$가 어떤 지표의 값에 따라 치우쳐 있다는 뜻입니다.

큰 계수를 갖는 지표를 모은 [[large-spectrum|큰 스펙트럼]]은 원소가 많지 않습니다. $A$가 $G$에서 차지하는 비율과 문턱만으로 개수가 눌리고 $G$의 크기는 상관이 없습니다. 끝의 [[finite-fourier-examples|예]]에서는 부분군, 구간, 좌표벡터의 집합의 계수를 끝까지 계산합니다. 앞의 항목들을 읽다가 식이 추상적으로 보이면 이 계산을 먼저 보아도 좋습니다.
