---
title: ℝⁿ 의 상자와 다르부 합
summary: ℝⁿ 의 닫힌 상자와 그 부피, 상자의 분할과 작은 상자, 분할의 세분, 상자 위의 다르부 합과 리만 적분을 정의하고, 적분가능성 판정과 1차원·2차원 적분과의 일치를 증명한다. 작은 상자는 축마다의 조각 번호를 적은 첨수 열로 부르고, 합은 첨수 열의 유한집합 위에서 더한다.
concepts:
  - closed-box-in-rn
  - partition-of-a-box
  - refinement-of-a-box-partition
  - darboux-sums-on-a-box
  - refinement-and-darboux-sums-on-a-box
  - riemann-integral-on-a-box
  - riemann-integral-on-a-box-in-low-dimensions
---

다변수 해석학 강의는 다중적분을 곱집합 $\mathbb{R} \times \mathbb{R}$의 직사각형 위에서만 다루었습니다([[partition-of-a-rectangle]], [[darboux-sums-on-a-rectangle]]). 이 단원은 같은 일을 $\mathbb{R}^n$에서 하기 위한 받침을 놓습니다. 먼저 좌표마다 "두 수 사이"라는 조건으로 [[closed-box-in-rn|닫힌 상자]]를 정의하고, 그 부피를 변의 길이의 곱으로 정합니다. 하이네–보렐 정리 항목의 반지름 $r$인 닫힌 상자는 이 정의의 특수한 경우이고, 닫힌구간과 닫힌 직사각형은 $\mathbb{R}^1$, $\mathbb{R}^2$로 옮기면 닫힌 상자가 됩니다. 둘 다 진술에 두었습니다.

[[partition-of-a-box|상자의 분할]]은 축마다 구간을 나누는 분할의 열입니다. 작은 상자를 한 줄로 늘어놓는 대신 "축마다 몇 번째 조각인가"를 적은 첨수 열로 부르고, 합은 첨수 열 전체의 유한집합 위에서 더합니다. 유한집합 위의 합은 조합론과 그래프 이론 강의의 [[sum-over-a-finite-set|유한집합 위의 합]]을 빌립니다. 이렇게 하면 작은 상자의 부피의 합이 축마다 길이의 합을 곱한 것이 되어 상자의 부피와 같다는 것을 바로 보일 수 있습니다.

[[refinement-of-a-box-partition|세분]]은 축마다 칼집을 더 넣는 것입니다. 세분의 작은 상자마다 그것을 품는 원래의 작은 상자가 하나뿐이고, 한 작은 상자에서 잘려 나온 조각들이 그 작은 상자를 덮고 부피를 나누어 갖는다는 것을 증명합니다. 그 위에 [[darboux-sums-on-a-box|상자 위의 다르부 합]]을 작은 상자마다의 하한·상한과 부피로 정의합니다.

분할과 다르부 합은 비퇴화 닫힌 상자(모든 변의 길이가 양수인 상자)에서만 정의합니다. 한 변의 길이가 $0$인 퇴화 상자는 닫힌 상자로는 허락하지만 분할하지 않습니다.

세분하면 하합은 커지거나 그대로이고 상합은 작아지거나 그대로입니다([[refinement-and-darboux-sums-on-a-box]]). 그래서 하적분은 상적분 이하이고, 둘이 같을 때 [[riemann-integral-on-a-box|상자 위의 리만 적분]]을 정의합니다. 적분가능성의 판정(상합과 하합의 차가 얼마든지 작은 분할이 있다)도 같은 항목에 둡니다. 정의와 증명의 길은 1차원과 직사각형에서와 같습니다.

이 사이트는 $\mathbb{R}$과 $\mathbb{R}^1$, $\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$를 같은 것으로 보지 않으므로, 구간 위의 적분, 직사각형 위의 적분, 상자 위의 적분은 정의로는 서로 다릅니다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]] 항목은 $te_1$과 $\varphi$로 옮기면 다르부 합과 적분값까지 셋이 맞아떨어진다는 것을 증명합니다. 그래서 상자 위의 정의가 앞 강의들의 정의와 따로 놀지 않습니다.
