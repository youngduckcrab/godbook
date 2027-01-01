---
title: 쌍둥이 문제
title_en: The Twin Paradox
aliases: [쌍둥이 역설, 고유시간의 최대, twin paradox, clock paradox, differential aging]
kind: theorem
field: relativity
msc: ["83A05", "51B20"]
level: undergrad
summary: 두 점을 잇는 시간꼴 세계선 가운데 고유시간이 가장 긴 것은 곧은 세계선이고, 다른 것은 모두 그보다 짧다. 일정한 속력으로 갔다가 같은 속력으로 돌아오면 고유시간은 로런츠 인자로 나눈 만큼이 된다. 고유시간은 얼마든지 0 에 가까울 수 있지만 0 이 되지는 않는다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, pseudo-orthonormal-basis, inertial-observer, relative-velocity, proper-time, integral-of-vector-valued-function, monotonicity-of-the-integral, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, curves-and-mean-value-inequality, partition-of-an-interval, convex-set]
proof: full
sources:
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, Proposition 16, p.13; Remark 5, p.15"
    checked: original
    note: "출처의 명제는 공간이 1차원이고 세계선이 두 선분으로 꺾인 경우이며, 세 점이 한 직선에 있지 않을 때의 부등식이다. 굽은 세계선의 경우는 Remark 5 에 증명 없이 적혀 있다. 이 항목의 (2)는 공간의 차원이 n 일 때를 등호의 조건까지 증명한다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Special/ProperTime.lean 195행(properTime_le_properTimeBetween), 314행(properTime_eq_properTimeBetween_iff); Physlib/Relativity/Special/TwinParadox/Basic.lean 88행(ageGap_eq_zero_iff), 129행(ageGap_nonneg), 195행(example1_ageGap)"
    checked: original
    note: "출처의 정리는 접벡터가 빛꼴이나 영벡터인 것도 허용하는 C¹ 곡선에 대한 것이고, 끝점의 차가 미래 시간꼴이라고 가정한다. 이 항목은 접벡터가 늘 시간꼴인 대신 꺾인 점을 허용하고, 끝점의 차가 미래 시간꼴이라는 것은 (1)에서 증명한다. 곧은 쪽의 4-속도와의 짝을 적분해 비교하는 증명의 길은 같다. TwinParadox/Basic.lean 은 곧은 두 구간으로 다녀오는 경우를 따로 다루며, 195행의 예는 (4)에서 T = 15, v = 4/5 로 둔 것과 같은 수이다."
  - ref: minguzzi-differential-aging
    loc: "I절, 코시–슈바르츠 부등식을 쓰는 문단, p.1; I.A절, p.1–2"
    checked: original
    note: "두 구간에서 속력이 같은 왕복의 비 √(1 − v²)이 이 항목의 (4)이다. 출처는 그것을 가속도에 대한 식에서 얻고, 이 항목은 두 벡터의 합으로 얻는다. p.1 에서는 공간이 1차원일 때 돌아온 쪽의 시간이 더 짧다는 것과 등호의 조건을 코시–슈바르츠 부등식으로 얻는데, 이것이 (2)의 한 경우이다."
  - ref: zakamska-special-relativity
    loc: "4.3절, 쌍둥이 역설의 문단, p.40–41; Problem 4.4, p.42"
    checked: original
    note: "출처는 머문 사람이 멈추어 있는 기준틀에서 두 적분을 견주어 다녀온 사람이 덜 늙는다는 것을 설명한다. (3)의 부등식과 같은 비교이다. 예시 '둥글게 돌아 제자리로'는 일정한 빠르기로 돌아다니다 오는 Problem 4.4 와 같은 발상이고 수는 다르다."
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 식 (9)와 그 뒤의 문장, p.8"
    checked: original
    note: "출처는 시간의 방향이 같은 시간꼴 벡터의 거꾸로 된 삼각부등식과 등호의 조건을 적고, 이것이 쌍둥이 역설 뒤에 있는 기하라고 말한다. (2)에서 세계선이 한 번 꺾인 경우이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], 미래 시간꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 민코프스키 길이 $|\cdot|_\eta$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 관찰자와 4-속도, 시간 차는 [[inertial-observer|관성 관찰자와 4-속도]], 상대속력은 [[relative-velocity|상대속도]]의 것이고, 조각마다 시간꼴인 세계선과 그 고유시간 $\tau(z)$는 [[proper-time|시간꼴 세계선과 고유시간]]의 (7)의 것이다. [[convex-set|선분]]은 양 끝점을 품는다.

$a < b$이고 $z : [a, b] \to \mathbb{R}^{1+n}$이 조각마다 시간꼴인 세계선이며 $x = z(a)$, $y = z(b)$라 하자. 이때 $z$가 $x$에서 $y$로 간다고 한다.

1. (끝점) $y - x$는 미래 시간꼴 벡터이다.
2. (곧은 길이 가장 길다)
   $$
   \tau(z) \le |y - x|_\eta
   $$
   이다. 등호가 성립하는 것은 정확히 모든 $\lambda \in [a, b]$에서 $z(\lambda)$가 $x$와 $y$를 잇는 선분 위에 있을 때이다.
3. (관찰자의 시계와의 비교) 모든 관찰자에게 $x$에서 $y$까지의 시간 차는 $\tau(z)$ 이상이다. 4-속도가 $u$인 관찰자에게 그 시간 차가 $\tau(z)$와 같은 것은 정확히 모든 $\lambda \in [a, b]$에서 $z(\lambda) - x$가 $u$의 실수배일 때이다.
4. (왕복) $u$가 4-속도이고 $f \in u^{\perp}$, $q(f) = 1$이며 $0 \le v < 1$, $\gamma = 1/\sqrt{1 - v^2}$이라 하자. $u_+ = \gamma(u + vf)$와 $u_- = \gamma(u - vf)$는 4-속도이고 $u$와의 상대속력이 $v$이다. $T > 0$일 때 $x$에서 4-속도 $u_+$로 곧게 나아가 고유시간 $\frac{T}{2\gamma}$를 보내고, 이어서 4-속도 $u_-$로 곧게 고유시간 $\frac{T}{2\gamma}$를 보내는 세계선은 $x + Tu$에 이르고, 그 고유시간은
   $$
   \frac{T}{\gamma} = T\sqrt{1 - v^2}
   $$
   이다.
5. (짧은 쪽에는 끝이 없다) $y - x$가 미래 시간꼴 벡터이고 $0 < T' \le |y - x|_\eta$인 실수 $T'$마다, $x$에서 $y$로 가는 조각마다 시간꼴인 세계선 가운데 고유시간이 $T'$인 것이 있다. 고유시간이 $0$인 것은 없다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$, the Minkowski length $|\cdot|_\eta$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Observers, four-velocities and time differences are as in the definition of inertial observers, and the relative speed is as in the definition of relative velocity. Piecewise timelike world lines and their proper time $\tau(z)$ are as in (7) of the definition of proper time. Segments contain their endpoints.

Let $a < b$, let $z : [a, b] \to \mathbb{R}^{1+n}$ be a piecewise timelike world line, and put $x = z(a)$, $y = z(b)$. We then say that $z$ goes from $x$ to $y$.

1. (Endpoints) $y - x$ is a future timelike vector.
2. (The straight way takes longest)
   $$
   \tau(z) \le |y - x|_\eta .
   $$
   Equality holds if and only if $z(\lambda)$ lies on the segment joining $x$ and $y$ for every $\lambda \in [a, b]$.
3. (Comparison with the clock of an observer) For every observer the time difference from $x$ to $y$ is at least $\tau(z)$. For an observer with four-velocity $u$ it equals $\tau(z)$ if and only if $z(\lambda) - x$ is a real multiple of $u$ for every $\lambda \in [a, b]$.
4. (Round trip) Let $u$ be a four-velocity, $f \in u^{\perp}$ with $q(f) = 1$, $0 \le v < 1$ and $\gamma = 1/\sqrt{1 - v^2}$. Then $u_+ = \gamma(u + vf)$ and $u_- = \gamma(u - vf)$ are four-velocities whose relative speed to $u$ is $v$. Let $T > 0$. The world line that starts at $x$, moves straight with four-velocity $u_+$ for the proper time $\frac{T}{2\gamma}$ and then straight with four-velocity $u_-$ for the proper time $\frac{T}{2\gamma}$ arrives at $x + Tu$, and its proper time is
   $$
   \frac{T}{\gamma} = T\sqrt{1 - v^2} .
   $$
5. (No shortest one) Let $y - x$ be a future timelike vector. For every real number $T'$ with $0 < T' \le |y - x|_\eta$ there is a piecewise timelike world line from $x$ to $y$ with proper time $T'$. There is none with proper time $0$.
:::

## 직관

쌍둥이 가운데 하나는 집에 있고 하나는 먼 곳에 갔다가 돌아옵니다. 집에 있는 쪽의 세계선은 곧고, 다녀온 쪽의 세계선은 어딘가에서 굽거나 꺾입니다. 유클리드 평면에서 두 점을 잇는 곧은 길이 가장 짧은 것처럼, 시공간에서는 곧은 길이 가장 깁니다. 부등호가 반대인 까닭은 시간 쪽과 공간 쪽의 부호가 다르기 때문입니다.

"움직임은 상대적이니 다녀온 쪽에서 보면 집에 있던 쪽이 움직인 것 아닌가"라고 물을 수 있습니다. 그 말이 통하는 것은 두 사람이 모두 관성 관찰자일 때뿐입니다. 곧은 세계선은 어느 관찰자가 보아도 곧고 꺾인 세계선은 어느 관찰자가 보아도 꺾여 있으므로, 두 사람의 처지는 처음부터 다릅니다.

## 증명

:::idea
끝점을 잇는 곧은 길의 4-속도 $u$를 고정하고, 굽은 길의 접벡터 $z'$을 $u$와 짝짓는다. $-\eta(z', u)$를 적분하면 세계선의 모양과 상관없이 $|y - x|_\eta$가 되고, 역 코시–슈바르츠 부등식은 $-\eta(z', u) \ge |z'|_\eta$라고 말한다.
:::

:::hint
$-\eta(z'(\lambda), u)$는 어떤 실함수의 도함수인가?
:::

:::hint
(5)에서는 꺾인 곳이 하나인 (4)의 세계선만으로 충분하다. $v$가 $1$에 가까워지면 $T/\gamma$는 어떻게 되는가?
:::

:::proof
"역CS의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]], "벡터의 종류의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 번호이다. $z$의 [[partition-of-an-interval|분할]]의 점을 $\lambda_0, \dots, \lambda_m$, 그 작은 구간을 $I_1, \dots, I_m$이라 하고, $I_i$에서는 $z'$을 $z$를 $I_i$로 제한한 것의 도함수로 읽는다. 다음 사실을 쓴다.

(가) $[c, d]$ 위의 연속함수 $f$가 $f \ge 0$이고 $\int_c^d f = 0$이면 $f = 0$이다. $F(t) = \int_c^t f$는 도함수가 $f \ge 0$이어서 단조증가이고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4), [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)) $F(c) = F(d) = 0$이므로 $F = 0$이고 $f = F' = 0$이다.

**(1)의 증명.** $I_i = [c, d]$라 하자. $w = z(d) - z(c)$로 두면 [[integral-of-vector-valued-function|곡선의 적분]]의 (5)의 (ii)와 (7)에 의해 $w_0 = \int_c^d z_0'$이고 $\lVert \mathbf{w} \rVert \le \int_c^d \lVert \mathbf{z}' \rVert$이다. $z_0' - \lVert \mathbf{z}' \rVert$는 연속이고 늘 양수이므로(벡터의 종류의 (2)) (가)와 [[monotonicity-of-the-integral|적분의 단조성]]의 (4)에 의해 그 적분은 양수이다. 그러므로 $\lVert \mathbf{w} \rVert < w_0$이고 $w$는 미래 시간꼴이다. $y - x$는 이런 벡터 $m$개의 합이므로 벡터의 종류의 (5)에 의해 미래 벡터이고, 시간꼴 벡터가 들어 있으므로 빛꼴이 아니다.

**(2)의 증명.** $L = |y - x|_\eta > 0$, $u = (y - x)/L$로 두면 $u$는 4-속도이다. $\phi(\lambda) = -\eta(z(\lambda) - x, u)$는 연속이고 $I_i$에서 도함수가 $-\eta(z'(\lambda), u)$이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)). $\phi(a) = 0$이고 $\phi(b) = -\eta(Lu, u) = L$이다. 역CS의 (4)에 의해 $I_i$에서
$$
-\eta(z'(\lambda), u) \ge |z'(\lambda)|_\eta
$$
이다. 양쪽을 $I_i$에서 적분하고 모든 $i$에서 더하면 왼쪽은 $\phi(b) - \phi(a) = L$, 오른쪽은 $\tau(z)$이다.

등호가 성립한다고 하자. 그러면 $0$ 이상인 연속함수 $-\eta(z', u) - |z'|_\eta$를 $I_i$에서 적분한 것의 합이 $0$이므로 각각이 $0$이고, (가)에 의해 모든 $I_i$의 모든 점에서 $-\eta(z', u) = |z'|_\eta$이다. 역CS의 (4)에 의해 $z'(\lambda) = c(\lambda)u$이고 $c(\lambda) > 0$이다. $u$와의 짝을 보면 $c = \phi'$이다. 곡선 $z - x - \phi u$는 연속이고 $I_i$에서 도함수가 $0$이므로 $I_i$마다 상수이고, $a$에서 $0$이므로 늘 $0$이다. 곧 $z(\lambda) = x + \phi(\lambda)u$이다. $\phi$는 $I_i$마다 단조증가이고 $\phi(a) = 0$, $\phi(b) = L$이므로 $0 \le \phi \le L$이고 $z(\lambda)$는 선분 위에 있다.

거꾸로 $z(\lambda)$가 늘 선분 위에 있으면 $z(\lambda) = x + \psi(\lambda)u$이고 $0 \le \psi \le L$이다. $u$와 짝지으면 $\psi = \phi$이므로 $\phi$는 $I_i$에서 연속미분가능하고 $z' = \phi' u$이다. 이것이 미래 벡터이므로 $\phi' > 0$이고 $|z'|_\eta = \phi'$이다. 적분하여 더하면 $\tau(z) = \phi(b) - \phi(a) = L$이다.

**(3)의 증명.** 시간 차는 $-\eta(y - x, u)$이고([[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (iii)), 역CS의 (4)와 (2)에 의해
$$
-\eta(y - x, u) \ge |y - x|_\eta \ge \tau(z)
$$
이다. 두 등호가 함께 성립하는 것은 $y - x$가 $u$의 양수배이고 $z(\lambda)$가 늘 $x$와 $y$를 잇는 선분 위에 있을 때이다. 그러면 $z(\lambda) - x$는 늘 $u$의 실수배이다. 거꾸로 $z(\lambda) - x$가 늘 $u$의 실수배이면 $y - x$는 $u$의 실수배인 미래 벡터이므로 양수배 $Lu$이다. (2)의 증명의 마지막 문단의 계산은 $0 \le \psi \le L$을 쓰지 않으므로 $\tau(z) = L$이고, 시간 차도 $L$이다.

**(4)의 증명.** $q(u \pm vf) = -1 + v^2$이므로 $q(u_\pm) = -1$이고 $\eta(u_\pm, u) = -\gamma < 0$이다. 역CS의 (1)의 (ii)에 의해 $u_\pm$는 미래 벡터이고, [[relative-velocity|상대속도]]의 (1)에 의해 상대속력은 $\sqrt{1 - \gamma^{-2}} = v$이다. 두 조각의 접벡터가 4-속도이므로 고유시간은 $\frac{T}{2\gamma} + \frac{T}{2\gamma}$이다. 끝점은
$$
x + \frac{T}{2\gamma}(u_+ + u_-) = x + Tu
$$
이다.

**(5)의 증명.** $L = |y - x|_\eta$, $u = (y - x)/L$로 두고, $f \in u^{\perp}$, $q(f) = 1$인 $f$를 잡는다. $u$를 첫 항으로 하는 유사정규직교 기저의 둘째 항이 그런 벡터이다([[pseudo-orthonormal-basis|유사정규직교 기저]]의 (3)). $v = \sqrt{1 - (T'/L)^2}$으로 두면 $0 \le v < 1$이고 $\gamma = L/T'$이다. (4)에서 $T = L$로 둔 세계선이 $x + Lu = y$에 이르고 고유시간은 $L/\gamma = T'$이다. 고유시간이 $0$인 것이 없다는 것은 [[proper-time|시간꼴 세계선과 고유시간]]의 (1)이다.
:::

## 예시와 반례

:::example[속력이 서로 다른 왕복]
예시로 잡은 수입니다. $n = 1$에서 $(0, 0)$을 떠나 속력 $\frac{3}{5}$으로 $(20, 12)$까지 가고, 속력 $\frac{4}{5}$로 $(35, 0)$까지 돌아옵니다. 다녀온 쪽의 고유시간은 $\sqrt{400 - 144} + \sqrt{225 - 144} = 16 + 9 = 25$입니다. 집에 있던 쪽은 $35$입니다.
:::

:::example[둥글게 돌아 제자리로]
꺾이지 않고 매끄럽게 돌아와도 결과는 같습니다. 반지름이 $r$인 원을 일정한 속력 $v = \frac{3}{5}$으로 한 바퀴 돌면, 제자리에 있던 표준 관찰자의 시간이 $T$일 때 도는 쪽의 고유시간은 $\frac{4}{5}T$입니다.
:::

:::counterexample[차이는 방향을 돌린 순간에 생기는 것이 아니다]
(4)에서 $v > 0$을 그대로 두고 $T$만 두 배로 하면, 방향을 돌리는 모습은 똑같은데 차이 $T - T/\gamma$는 두 배가 됩니다. 그러므로 차이를 꺾인 점 하나에서 생긴 것으로 볼 수 없습니다. 차이는 두 세계선 전체의 모양으로 정해집니다.
:::

:::counterexample[빛꼴을 허용하면 0 에 닿는다]
$n = 1$에서 $(0, 0)$에서 $(1, 1)$을 거쳐 $(2, 0)$으로 가는 꺾은선의 두 접벡터는 빛꼴이고 $\sqrt{-q(z')}$의 적분은 $0$입니다. (5)에서 $0$을 얻지 못한 것은 접벡터가 시간꼴이라고 정했기 때문입니다.
:::

## 확인 질문

:::check[두 사람이 모두 가속했다가 다시 만나면 누가 덜 늙었는가?]
(2)는 한쪽이 곧을 때만 답을 줍니다. 둘 다 굽은 세계선이면 두 고유시간을 각각 적분해서 견주어야 합니다. 예를 들어 (4)에서 $v > 0$일 때 $f$를 $-f$로 바꾼 두 세계선은 서로 다르지만 고유시간이 같습니다.
:::

:::check[두 점 $x$, $y$의 차가 공간꼴이면 $x$에서 $y$로 가는 시간꼴 세계선이 있는가?]
없습니다. (1)에 의해 시간꼴 세계선의 끝점에서 시작점을 뺀 것은 늘 미래 시간꼴 벡터입니다.
:::
