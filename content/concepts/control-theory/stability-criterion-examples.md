---
title: 안정성 판정의 예와 한계
title_en: Examples and Limits of the Stability Criteria
aliases: [이득의 안정 범위, 시간에 따라 변하는 계수의 안정성, frozen eigenvalues, time-varying linear system counterexample, gain margin example]
kind: proposition
field: control-theory
msc: ["93D20", "34D20"]
level: undergrad
summary: 삼차식 하나에서 안정한 이득의 범위를 구하고, 계수가 모두 양수여도 안정하지 않은 사차식을 본다. 계수가 시간에 따라 변하는 방정식에서는 매 순간의 고윳값이 음수여도 해가 커질 수 있다.
requires: [routh-hurwitz-criterion, hurwitz-determinants, routh-reduction, argument-change-along-imaginary-axis, roots-of-unity, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, characteristic-polynomial]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.1.1절 Reminders on stability notions, Remark 27, p.59; 3.1.2절 Remark 29, p.61; 3.2절 Stabilization of instationary linear systems, pp.61–62; 3.3.1절 Example 13, p.63"
    checked: original
    note: "계수가 모두 0 이상인 것으로는 모자란다는 언급(다항식 z⁴ + z² + 1)과, 매 순간의 행렬이 안정하지만 0으로 가지 않는 해가 있는 방정식의 예가 출처에 있다. 이 항목은 다른 다항식과 다른 행렬을 쓴다. 출처의 해도 e^((a−1)t)(cos t, −sin t)로 돌면서 움직이고, (3)은 같은 발상이다. 되먹임의 계수가 만족할 조건을 루스나 후르비츠의 판정으로 정하는 (1)의 방법은 Remark 29에 적혀 있고, Example 13은 도립진자의 되먹임에 루스의 판정을 써서 네 부등식을 얻는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
후르비츠 다항식은 [[argument-change-along-imaginary-axis|허수축을 따라 변하는 편각]]의 것이고 근은 복소수 근이다. 다음이 성립한다.

1. (이득의 범위) $K$가 실수일 때 $X^3 + 2X^2 + 3X + K$가 후르비츠 다항식인 것은 정확히 $0 < K < 6$일 때이다. $K > 6$이면 실수부가 양수인 근이 나타나는 횟수까지 세어 두 개, $K < 0$이면 한 개 있다. $K = 6$이면 $i\sqrt{3}$과 $-i\sqrt{3}$이 근이고, $K = 0$이면 $0$이 근이다.
2. (계수가 양수인 것으로는 모자란다) $X^4 + X^3 + X^2 + X + 1$은 계수가 모두 양수이지만 후르비츠 다항식이 아니다. 근은 $\exp(2\pi ik/5)$($k = 1, 2, 3, 4$)이고 그 가운데 $k = 1$과 $k = 4$인 것의 실수부가 양수이다.
3. (변하는 계수) 실수 $t$에 대하여
   $$
   \begin{aligned}
   a_{1,1}(t) &= -1 + 2\sin 4t, \\
   a_{1,2}(t) &= 2 + 2\cos 4t, \\
   a_{2,1}(t) &= -2 + 2\cos 4t, \\
   a_{2,2}(t) &= -1 - 2\sin 4t
   \end{aligned}
   $$
   이고 $A(t)$를 $(j, k)$ 성분이 $a_{j,k}(t)$인 $2 \times 2$ 행렬이라 하자. 모든 $t$에서 $A(t)$의 고윳값은 $-1$ 하나뿐이다. 그러나
   $$
   x(t) = \exp(t)
   \begin{pmatrix}
   \cos 2t + \sin 2t \\
   \cos 2t - \sin 2t
   \end{pmatrix}
   $$
   는 $x'(t) = A(t)x(t)$의 해이고 $\lVert x(t) \rVert = \sqrt{2}\exp(t)$이다.
:::

:::english
Roots are complex roots.

1. For real $K$, the polynomial $X^3 + 2X^2 + 3X + K$ is Hurwitz if and only if $0 < K < 6$. Counted with multiplicity, it has two roots with positive real part if $K > 6$ and one if $K < 0$. For $K = 6$ the numbers $\pm i\sqrt{3}$ are roots, and for $K = 0$ the number $0$ is a root.
2. All coefficients of $X^4 + X^3 + X^2 + X + 1$ are positive, but it is not Hurwitz. Its roots are $\exp(2\pi ik/5)$ for $k = 1, 2, 3, 4$, and those with $k = 1$ and $k = 4$ have positive real part.
3. For real $t$ let $A(t)$ be the $2 \times 2$ matrix with rows $(-1 + 2\sin 4t,\ 2 + 2\cos 4t)$ and $(-2 + 2\cos 4t,\ -1 - 2\sin 4t)$. For every $t$ the only eigenvalue of $A(t)$ is $-1$. Nevertheless $x(t) = \exp(t)(\cos 2t + \sin 2t,\ \cos 2t - \sin 2t)$ solves $x'(t) = A(t)x(t)$, and $\lVert x(t) \rVert = \sqrt{2}\exp(t)$.
:::

## 직관

되먹임의 세기 $K$를 키우면 처음에는 목표에 빨리 다가가지만, 지나치면 넘치고 되돌아오기를 되풀이하다가 흔들림이 점점 커집니다. 샤워기 온도를 급하게 맞추려다 뜨겁고 차갑기를 되풀이하는 것과 같습니다. (1)은 그 경계가 정확히 어디인지 보여 줍니다. $K = 6$에서는 흔들림이 줄지도 늘지도 않고, 근이 허수축 위에 있습니다.

(3)은 다른 종류의 경고입니다. 사진을 찍듯이 순간순간의 $A(t)$만 보면 늘 안정합니다. 그런데 이 행렬은 어떤 방향의 벡터를 잠시 크게 늘리는 성질이 있습니다. 계수가 변하지 않으면 벡터가 그 방향을 곧 벗어나 줄어듭니다. 그런데 늘리는 방향이 벡터를 따라 함께 돌면 벡터는 계속 늘어나기만 합니다. 그네를 미는 사람이 때를 맞추어 미는 것과 비슷합니다. 그래서 이 단원의 판정은 계수가 상수인 방정식에만 씁니다.

## 증명

:::idea
(1)과 (2)는 루스 표와 직접 계산이다. (3)은 각속도 $2$로 도는 좌표 $z = R(t)x$로 옮기면 상수계수 방정식이 된다.
:::

:::hint
(3)은 $x$를 미분하여 확인해도 됩니다. $\sin 4t = 2\sin 2t\cos 2t$, $1 + \cos 4t = 2\cos^2 2t$, $1 - \cos 4t = 2\sin^2 2t$를 쓰십시오.
:::

:::proof
**(1)** [[hurwitz-determinants|후르비츠 행렬식 판정]]의 (3)의 (ii)를 $a_3 = 1$, $a_2 = 2$, $a_1 = 3$, $a_0 = K$에 쓰면 조건은 $K > 0$과 $6 > K$이다. 루스 표의 첫 열은 $1$, $2$, $(6 - K)/2$, $K$이다. $K > 6$이면 부호가 두 번, $K < 0$이면 한 번 바뀌고 어느 수도 $0$이 아니므로 [[routh-hurwitz-criterion|루스–후르비츠 판정]]의 (1)에서 근의 개수를 얻는다. $K = 6$이면 다항식은 $(X + 2)(X^2 + 3)$이고, $K = 0$이면 $X(X^2 + 2X + 3)$이다.

**(2)** 이 다항식에 $X - 1$을 곱하면 $X^5 - 1$이다. $X^5 - 1$의 근은 $\exp(2\pi ik/5)$($0 \le k \le 4$)이고([[roots-of-unity|단위근]]) 서로 다르다. $k = 0$인 $1$은 원래 다항식의 값이 $5$이므로 근이 아니고, 나머지 네 수가 근이다. 실수부는 $\cos(2\pi k/5)$이다. $0 < 2\pi/5 < \pi/2$이므로 $k = 1$일 때 양수이고, $\cos(8\pi/5) = \cos(2\pi/5)$이므로 $k = 4$일 때도 양수이다.

**(3)** $A(t)$의 대각합은 $-2$이고 행렬식은
$$
\begin{aligned}
&(1 - 4\sin^2 4t) - (4\cos^2 4t - 4) \\
&= 1 - 4 + 4 = 1
\end{aligned}
$$
이므로 특성다항식은 $(x + 1)^2$이고 고윳값은 $-1$뿐이다. $C = \cos 2t$, $S = \sin 2t$로 쓰면 $\sin 4t = 2SC$, $\cos 4t = 2C^2 - 1 = 1 - 2S^2$이므로
$$
A(t) =
\begin{pmatrix}
-1 + 4SC & 4C^2 \\
-4S^2 & -1 - 4SC
\end{pmatrix}
$$
이다. $A(t)$를 $(C + S,\ C - S)$에 곱한 벡터의 첫 성분은
$$
\begin{aligned}
&-(C + S) + 4SC(C + S) \\
&\quad + 4C^2(C - S) \\
&= -(C + S) + 4C(S^2 + C^2) \\
&= 3C - S
\end{aligned}
$$
이고 둘째 성분은
$$
\begin{aligned}
&-4S^2(C + S) - (C - S) \\
&\quad - 4SC(C - S) \\
&= -(C - S) - 4S(S^2 + C^2) \\
&= -C - 3S
\end{aligned}
$$
이다. 한편 $\exp(-t)x'(t)$의 첫 성분은 $(C + S) + (-2S + 2C) = 3C - S$이고 둘째 성분은 $(C - S) + (-2S - 2C) = -C - 3S$이다. 따라서 $x'(t) = A(t)x(t)$이다. $(C + S)^2 + (C - S)^2 = 2$이므로 $\lVert x(t) \rVert = \sqrt{2}\exp(t)$이다.
:::

## 예시와 반례

:::example[도는 좌표에서 본 (3)의 방정식]
$R(t) = \begin{pmatrix} \cos 2t & -\sin 2t \\ \sin 2t & \cos 2t \end{pmatrix}$로 두고 $z = R(t)x$라 하면 $A(t) = R(t)^T\begin{pmatrix} -1 & 4 \\ 0 & -1 \end{pmatrix}R(t)$이고
$$
z' = \begin{pmatrix} -1 & 2 \\ 2 & -1 \end{pmatrix}z
$$
입니다. 이 상수행렬의 고윳값은 $1$과 $-3$입니다. 고윳값 $1$의 고유벡터 $(1, 1)$에서 출발한 해 $z(t) = \exp(t)(1, 1)$을 $x = R(t)^Tz$로 되돌리면 (3)의 해가 됩니다. 매 순간의 행렬은 $\begin{pmatrix} -1 & 4 \\ 0 & -1 \end{pmatrix}$과 닮았지만, 좌표가 도는 몫이 더해져 전혀 다른 고윳값이 나왔습니다.
:::

:::counterexample[값 하나로 범위를 짐작하는 경우]
$X^3 + 2X^2 + 3X + K$에서 $K = 5$는 안정하고 $K = 7$은 안정하지 않습니다. 이 다항식에서는 이득을 줄이면 안전한 쪽으로 가지만, $K$를 $0$보다 작게 하면 다시 안정성을 잃습니다. $K = -1$이면 양수인 근이 하나 있습니다.
:::

## 확인 질문

:::check[$X^4 + X^3 + X^2 + X + 1$에서 루스 표는 어디에서 멈추는가?]
첫 두 줄은 $1, 1, 1$과 $1, 1$이고 셋째 줄의 첫 수는 $(1 \cdot 1 - 1 \cdot 1)/1 = 0$입니다. 첫 열에 $0$이 나왔으므로 루스–후르비츠 판정의 (2)에 의해 후르비츠 다항식이 아닙니다. 오른쪽 근이 몇 개인지는 거기에서 나오지 않습니다.
:::

:::check[(3)의 방정식의 모든 해가 커지는가?]
아닙니다. 도는 좌표에서 고윳값 $-3$의 고유벡터 $(1, -1)$에서 출발한 해는 $\exp(-3t)$에 비례해 줄어듭니다. 그 밖의 방향에서 출발한 해는 $(1, 1)$ 방향의 성분이 있으므로 커집니다.
:::
