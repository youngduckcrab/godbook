---
title: 디오판토스 근사
summary: 민코프스키 정리로 여러 실수를 같은 분모로 근사하고 정수 계수 일차형식을 작게 만든다. 세제곱근 2 로 그 지수를 더 키울 수 없음을 보이고, 코사인 곱의 평균을 계산하여 크로네커 근사 정리를 증명한다.
concepts:
  - dirichlet-simultaneous-approximation
  - small-values-of-linear-forms
  - exponent-in-linear-forms-is-sharp
  - averages-of-trigonometric-products
  - kronecker-approximation-theorem
  - diophantine-approximation-examples
---

무리수를 분수로 얼마나 잘 근사할 수 있을까요? 수가 하나일 때는 디리클레 근사 정리와 연분수가 답을 줍니다. 이 단원은 수가 여러 개일 때를 다룹니다. 앞에서 배운 민코프스키 정리는 상자의 부피만 세면 정수해가 있다고 알려 주므로, 여러 부등식을 한꺼번에 만족하는 정수를 찾는 데 알맞습니다.

첫 두 항목은 같은 정리에 서로 다른 삼각행렬을 넣은 것입니다. [[dirichlet-simultaneous-approximation|디리클레 동시 근사]]는 정수 $q$ 하나로 $q\theta_1, \dots, q\theta_n$을 모두 정수 가까이로 보냅니다. [[small-values-of-linear-forms|일차형식의 작은 값]]은 정수를 여러 개 골라 $q_0 + q_1\theta_1 + \cdots + q_n\theta_n$ 하나를 아주 작게 만듭니다. 계수의 크기를 $Q$ 이하로 제한하면 값을 $\frac{1}{Q^n}$ 이하로 줄일 수 있습니다.

이 어림은 얼마나 좋은 것일까요? [[exponent-in-linear-forms-is-sharp|세제곱근 2 의 일차형식]]은 $n = 2$에서 지수를 더 키울 수 없음을 보입니다. 작은 수에 알맞은 수를 곱해 $0$이 아닌 정수를 만들고, 그런 정수의 절댓값이 $1$ 이상이라는 것을 씁니다. 부피를 세는 논증이 정수점이 있다고 말한다면, 이 논증은 너무 좋은 정수점은 없다고 말합니다.

단원의 뒷부분은 목표를 바꿉니다. $q\theta_1, \dots, q\theta_n$을 정수 가까이가 아니라, 정수만큼의 차이를 빼고 마음대로 고른 수들 가까이로 보내려 합니다. 여기에는 민코프스키 정리 대신 평균을 씁니다. [[averages-of-trigonometric-products|코사인 곱의 평균]]은 목표에 가까울 때만 값이 큰 함수를 지수함수의 합으로 펼치고, $q$를 따라 잡은 평균이 상수항으로 간다는 것을 보입니다. 가까이 간 $q$가 없다면 평균이 이보다 작아야 하므로 [[kronecker-approximation-theorem|크로네커 근사 정리]]를 얻습니다. 가정은 $1, \theta_1, \dots, \theta_n$이 유리수체 위에서 일차독립이라는 것이고, 이 가정은 꼭 필요합니다.

마지막 [[diophantine-approximation-examples|예]]에서는 제곱근 두 개로 가정을 확인하는 법을 정리합니다. $\sqrt{2}$와 $\sqrt{3}$에서는 목표에 가까이 가는 $q$를 실제로 찾고, $\sqrt{2}$와 $\sqrt{8}$에서는 아무리 기다려도 가까이 갈 수 없는 목표를 봅니다.
