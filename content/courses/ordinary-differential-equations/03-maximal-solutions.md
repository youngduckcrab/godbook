---
title: 해의 연장과 최대 해
summary: 자기 자신의 적분으로 눌리는 연속함수를 지수함수로 누르는 그론월 부등식을 시각의 앞쪽, 뒤쪽, 상수 꼴로 진술하고 증명한다.
concepts:
  - gronwall-inequality
---

[[gronwall-inequality|그론월 부등식]]은 연속함수 $\psi$가 자기 자신의 적분으로 눌린다는 부등식 $\psi(t) \le \alpha(t) + \int_{t_0}^{t} \beta\psi$에서, $\psi$를 적분 없이 $\alpha(t)\exp\bigl(\int_{t_0}^{t} \beta\bigr)$로 누르는 부등식을 이끌어 냅니다. 미분방정식의 해를 적분방정식으로 쓰면 두 해의 차이나 한 해의 노름이 이런 적분 부등식을 만족하는 일이 많아서, 해가 얼마나 빨리 벌어지거나 커질 수 있는지를 재는 데 씁니다.

증명의 중심은 리만 적분 강의의 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]과 [[exponential-function|지수함수]], 해석학 입문의 [[derivative-and-monotonicity|도함수와 증가·감소]]입니다. 적분한 부등식을 다루는 대신, 한 시각을 고정해 만든 함수의 도함수의 부호로 단조를 판정합니다. 초깃값을 주는 시각 $t_0$의 앞쪽과 뒤쪽을 따로 진술하고, 상수 $c$, $L$, $M$으로 쓴 꼴은 두 경우를 한 식 $(c + M|t - t_0|)\exp(L|t - t_0|)$로 묶습니다. 상수 꼴의 증명은 $L$로 나누지 않으므로 $L = 0$을 따로 다루지 않습니다.
