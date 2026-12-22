---
title: 매닌의 차수 등식
title_en: Manin's Recurrence for the Degrees
aliases: [매닌의 기본 등식, 차수의 점화식, Manin's basic identity, degree recurrence]
kind: lemma
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 유리함수체 위의 비튼 곡선에서 점 P_n 의 x좌표를 약분한 분수의 차수를 d_n 이라 하면 모든 정수 n 에서 d_(n−1) + d_(n+1) = 2d_n + 2 이다. 분자의 차수가 분모의 차수보다 크다는 것을 함께 증명한다.
requires: [degree-of-a-polynomial, field-of-fractions, universal-property-of-field-of-fractions, unique-factorization-of-polynomials, uniqueness-when-irreducibles-are-prime, divisibility-in-integral-domains, elliptic-curve, points-of-an-elliptic-curve, doubling-formula, x-coordinates-of-sum-and-difference, twisted-curve-over-rational-functions]
sources:
  - ref: ruiz-duarte-top-hasse-weil
    loc: "1절 Manin's proof of the Hasse inequality for genus one, p.2; 3절의 Corollary 3.16, Theorem 3.17 과 그 증명, pp.13–14"
    checked: original
    note: "출처는 등식 d_{n−1} + d_{n+1} = 2d_n + 2 를 'the basic identity' 라 부르고 증명은 다른 문헌([2, Lemma 8.5])을 가리킨다. 분자의 차수가 분모의 차수보다 크다는 것은 ψ_n(∞) = ∞ 에서 나온다고 한 문장으로 적는다. 이 항목의 증명은 자기준동형을 쓰지 않고 합과 차의 x좌표의 공식에서 두 사실을 함께 끌어낸다. 종수 2 인 곡선에서 (3)에 해당하는 등식은 Theorem 3.17 의 δ_{n−1} + δ_{n+1} = 2δ_n + 4 이고, 출처는 그것을 교차수로 증명한다. 그 증명은 Ψ_n 이 상수이면 δ_n = 0, δ_{n±1} = 2 임을 따로 확인하는데, 예시 '무한원점에서 한 걸음'의 첫 계산이 그 타원곡선판이다. 같은 예시의 차수 n² 은 Corollary 3.16 의 [n]*Θ ∼ n²Θ 와 같은 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$, $q$, $(a, b)$, $F[T]$, $g$, $K$, $\iota$, $\gamma$, $a_*$, $b_*$, 점 $Q_0$과 $P_n$, 줄인 비, $\operatorname{rdeg}$, $d_n$은 [[twisted-curve-over-rational-functions|유리함수체 위의 비튼 곡선]]의 것이다. $\deg$는 [[degree-of-a-polynomial|다항식의 차수]]이고, $\mathbf{o}$는 $E_{a_*,b_*}(K)$의 [[points-of-an-elliptic-curve|무한원점]]이다.

점 $R \in E_{a_*,b_*}(K)$에 대하여 다음 조건을 생각하자. $(r, s)$가 $R$의 줄인 비일 때
$$
\begin{gathered}
(\ast)\quad s = 0 \text{이거나,} \\
r \ne 0,\ s \ne 0,\ \deg r > \deg s \text{이다.}
\end{gathered}
$$
이 조건은 줄인 비를 어느 것으로 잡아도 같다.

1. (한 걸음) $R$이 $(\ast)$를 만족하면 $R + Q_0$과 $R - Q_0$도 $(\ast)$를 만족하고
   $$
   \begin{aligned}
   &\operatorname{rdeg}(R + Q_0) \\
   &\quad + \operatorname{rdeg}(R - Q_0) \\
   &\ = 2\operatorname{rdeg}(R) + 2
   \end{aligned}
   $$
   이다.
2. (분자의 차수) 모든 정수 $n$에서 $P_n$은 $(\ast)$를 만족한다. 따라서 $(r, s)$가 $P_n$의 줄인 비이면 $r \ne 0$이고 $d_n = \deg r$이다. $d_n = 0$인 것은 정확히 $P_n = \mathbf{o}$일 때이다.
3. (매닌의 차수 등식) 모든 정수 $n$에서
   $$
   d_{n-1} + d_{n+1} = 2d_n + 2
   $$
   이다.
:::

:::english
We use $F$, $q$, $(a, b)$, $F[T]$, $g$, $K$, $\iota$, $\gamma$, $a_*$, $b_*$, the points $Q_0$ and $P_n$, reduced ratios, $\operatorname{rdeg}$ and $d_n$ from the twisted curve over the field of rational functions.

For a point $R \in E_{a_*,b_*}(K)$ with reduced ratio $(r, s)$ consider the condition
$$
\begin{gathered}
(\ast)\quad s = 0, \text{ or} \\
r \ne 0,\ s \ne 0,\ \deg r > \deg s.
\end{gathered}
$$
It does not depend on the choice of the reduced ratio.

1. (One step) If $R$ satisfies $(\ast)$, then so do $R + Q_0$ and $R - Q_0$, and
   $$
   \begin{aligned}
   &\operatorname{rdeg}(R + Q_0) \\
   &\quad + \operatorname{rdeg}(R - Q_0) \\
   &\ = 2\operatorname{rdeg}(R) + 2.
   \end{aligned}
   $$
2. (The degree of the numerator) $P_n$ satisfies $(\ast)$ for every integer $n$. Hence if $(r, s)$ is a reduced ratio of $P_n$, then $r \ne 0$ and $d_n = \deg r$. We have $d_n = 0$ exactly when $P_n = \mathbf{o}$.
3. (Manin's recurrence) For every integer $n$,
   $$
   d_{n-1} + d_{n+1} = 2d_n + 2.
   $$
:::

## 직관

(3)을 $d_{n+1} - d_n = (d_n - d_{n-1}) + 2$로 옮겨 적으면, 차수의 증가량이 한 걸음마다 정확히 $2$씩 늘어난다는 말입니다. 그런 수열은 $n^2 + (\text{일차식})$ 꼴입니다. 점 $Q_0$을 되풀이해 더할 때 좌표가 급히 커지는 모습이 이차식으로 나타납니다.

까닭은 [[x-coordinates-of-sum-and-difference|합과 차의 x좌표]]에 있습니다. $R + Q_0$과 $R - Q_0$의 $X$좌표의 분자의 곱은, 배수를 빼면 $(Tr - as)^2 - 4bs(r + Ts)$입니다. $r$의 차수가 가장 크므로 이 식의 차수는 $T^2r^2$의 차수, 곧 $2\deg r + 2$입니다. 등식의 $2$는 $Q_0$의 $X$좌표 $T$의 제곱에서 온 것입니다.

조심할 곳은 "배수를 빼면"입니다. 식의 양쪽에 공통인수가 있어서 약분이 일어나면 차수가 줄어들 수 있습니다. 약분이 일어나지 않는다는 것이 증명의 핵심이고, 거기에 $4a^3 + 27b^2 \ne 0$이 쓰입니다.

## 증명

:::idea
합과 차의 x좌표의 (5)로 $R \pm Q_0$의 비와 $U$, $V$, $W$가 비례함을 얻는다. $U$, $V$, $W$에 공통인 기약원이 없음을 보여 비례상수가 상수 다항식임을 끌어낸 뒤 차수를 비교한다.
:::

:::hint
기약원 $\pi$가 $U = (r - Ts)^2$을 나누면 법 $\pi$로 $r$을 $Ts$로 바꿀 수 있다. 그때 $V$와 $W$는 무엇이 되는가?
:::

:::proof
$0$이 아닌 상수를 곱해도 영다항식인지와 차수는 그대로이므로, 유리함수체 위의 비튼 곡선의 (4)(i)에 의해 $(\ast)$는 줄인 비에 상관없다. [[unique-factorization-of-polynomials|체 위의 다항식의 유일 분해]]의 (1)과 [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $F[T]$는 유일 인수분해 정역이고 [[divisibility-in-integral-domains|기약원]]은 모두 소원이다.

**1의 증명.** $R$, $R + Q_0$, $R - Q_0$의 줄인 비를 차례로 $(r, s)$, $(A, B)$, $(C, D)$라 하자. $Q_0$의 줄인 비는 $(T, 1)$이다. $F[T]$의 원소
$$
\begin{aligned}
U &= (r - Ts)^2, \\
V &= 2(Tr + as)(r + Ts) \\
&\qquad + 4bs^2, \\
W &= (Tr - as)^2 \\
&\qquad - 4bs(r + Ts)
\end{aligned}
$$
를 둔다. 이것은 합과 차의 x좌표의 세 식에 $f = r$, $g = s$, $f' = T$, $g' = 1$을 넣은 것이다.

*단계 1. 비례한다.* 체 $K$와 타원곡선 $(a_*, b_*)$에서 합과 차의 x좌표의 (5)를 $d = \gamma$, $a_0 = \iota(a)$, $b_0 = \iota(b)$로 쓴다. $a_* = \gamma^2\iota(a)$, $b_* = \gamma^3\iota(b)$이고, 네 점의 비는 $(\gamma\iota(r), \iota(s))$, $(\gamma\iota(T), \iota(1))$, $(\gamma\iota(A), \iota(B))$, $(\gamma\iota(C), \iota(D))$이므로 가정이 맞는다. $\iota$가 환 준동형이므로 $c \in K$, $c \ne 0$이 있어
$$
\begin{aligned}
\iota(BD) &= c\,\iota(U), \\
\iota(AD + BC) &= c\,\iota(V), \\
\iota(AC) &= c\,\iota(W)
\end{aligned}
$$
이다.

*단계 2. $U$, $V$, $W$를 모두 나누는 기약원은 없다.* 기약원 $\pi$가 셋을 모두 나눈다고 하자. $\pi$는 소원이므로 $\pi \mid U$에서 $\pi \mid r - Ts$이다. $\pi \mid s$이면 $\pi \mid r$이 되어 $(r, s)$가 줄인 비라는 데 어긋난다. 따라서 $\pi \nmid s$이다. $V$와 $W$는 $r$의 다항식이고 $r - Ts$는 $\pi$의 배수이므로, $r$ 자리에 $Ts$를 넣은 것과 원래 것의 차는 $\pi$의 배수이다. 넣은 값은
$$
\begin{aligned}
&2(T^2s + as) \cdot 2Ts + 4bs^2 \\
&\ = 4s^2(T^3 + aT + b) = 4s^2g, \\
&(T^2s - as)^2 - 4bs \cdot 2Ts \\
&\ = s^2(T^4 - 2aT^2 \\
&\qquad - 8bT + a^2)
\end{aligned}
$$
이다. $\psi = T^4 - 2aT^2 - 8bT + a^2$이라 하면 $\pi$는 $4s^2g$와 $s^2\psi$를 나눈다. $\pi \nmid s$이고 [[elliptic-curve|타원곡선의 방정식]]의 (1)에 의해 $4$는 $F$에서 $0$이 아닌 상수라 가역원이므로 $\pi \mid g$, $\pi \mid \psi$이다. 가환환 $F[T]$에서 [[doubling-formula|배점 공식]]의 (3)의 둘째 등식을 $c = T$로 쓰면
$$
\begin{aligned}
&(3T^2 + 4a)\psi \\
&\quad - (3T^3 - 5aT - 27b)g \\
&\ = 4a^3 + 27b^2
\end{aligned}
$$
이므로 $\pi$는 $4a^3 + 27b^2$을 나눈다. 이것은 $F$의 $0$이 아닌 원소, 곧 $F[T]$의 가역원이므로 기약원이 나눌 수 없다. 어긋난다.

*단계 3. 비례상수는 상수이다.* [[field-of-fractions|분수체]] $(K, \iota)$는 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)에 의해 $F[T]$의 분수체 꼴의 쌍이다. $A$와 $B$를 모두 나누는 기약원이 없고 $C$와 $D$도 그러므로, 단계 1, 2와 합과 차의 x좌표의 (6)(ii), (iii)에 의해 $F[T]$의 가역원 $k$, 곧 $0$이 아닌 $k \in F$가 있어
$$
\begin{aligned}
U &= kBD, \\
V &= k(AD + BC), \\
W &= kAC
\end{aligned}
$$
이다.

*단계 4. $U$, $V$, $W$의 차수.* $e = \operatorname{rdeg}(R)$라 하자. $(\ast)$에 의해 $r \ne 0$이고 $e = \deg r$이다($s = 0$이면 유리함수체 위의 비튼 곡선의 (4)(iii)에 의해 $r$은 $0$이 아닌 상수이다). 다음을 보인다.
- $W \ne 0$이고 $\deg W = 2e + 2$이다.
- $U$와 $V$는 각각 $0$이거나 차수가 $2e + 1$ 이하이다.

$s = 0$이면 $e = 0$이고 $U = r^2$, $V = 2Tr^2$, $W = T^2r^2$이므로 성립한다. $s \ne 0$이라 하자. $\deg s \le e - 1$이다. $Tr$의 차수는 $e + 1$이고 $as$는 $0$이거나 차수가 $e - 1$ 이하이므로, $Tr - as$와 $Tr + as$의 차수는 $e + 1$이다. $Ts$의 차수는 $e$ 이하이므로 $r + Ts$와 $r - Ts$는 $0$이거나 차수가 $e$ 이하이다. 따라서 $U$는 $0$이거나 차수가 $2e$ 이하이고, $V$의 두 항은 각각 $0$이거나 차수가 $2e + 1$ 이하, $2e - 2$ 이하이다. $W$의 첫째 항의 차수는 $2e + 2$이고 둘째 항 $4bs(r + Ts)$는 $0$이거나 차수가 $2e - 1$ 이하이므로 $\deg W = 2e + 2$이다.

*단계 5. 분자의 차수의 합.* $W = kAC \ne 0$이므로 $A \ne 0$, $C \ne 0$이고 $\deg A + \deg C = 2e + 2$이다.

*단계 6. $R \pm Q_0$은 $(\ast)$를 만족한다.* $R + Q_0$이 만족하지 않는다고 하자. $A \ne 0$이므로 $B \ne 0$이고 $\deg A \le \deg B$이다. 그러면 $BC \ne 0$이고
$$
\begin{aligned}
\deg(BC) &\ge \deg(AC) \\
&= 2e + 2
\end{aligned}
$$
이다. $AD + BC = k^{-1}V$는 $0$이거나 차수가 $2e + 1$ 이하이므로 $BC$의 최고차항은 $AD$의 것과 지워져야 한다. 곧 $AD \ne 0$이고 $\deg(AD) = \deg(BC)$이다. $\deg A \le \deg B$이므로 $\deg D = \deg B + \deg C - \deg A \ge \deg C$이고,
$$
\begin{aligned}
\deg(BD) &\ge \deg(BC) \\
&\ge 2e + 2
\end{aligned}
$$
이다. 그런데 $BD = k^{-1}U$는 $0$이거나 차수가 $2e + 1$ 이하이므로 어긋난다. $R - Q_0$은 $(A, B)$와 $(C, D)$의 역할을 바꾸면 된다($BD$, $AD + BC$, $AC$는 이 바꿈에 그대로이다).

$(\ast)$를 만족하는 점의 $\operatorname{rdeg}$는 줄인 비의 첫 성분의 차수이므로 $\operatorname{rdeg}(R + Q_0) = \deg A$, $\operatorname{rdeg}(R - Q_0) = \deg C$이다. 단계 5가 구하는 등식이다.

**2의 증명.** $P_0$의 줄인 비 $(T^q, 1)$은 $q > 0$이므로 $(\ast)$를 만족한다. $P_{n+1} = P_n + Q_0$, $P_{n-1} = P_n - Q_0$이므로 (1)에 의해 $P_n$이 $(\ast)$를 만족하면 $P_{n+1}$과 $P_{n-1}$도 만족한다. 양쪽으로 귀납하면 모든 정수 $n$에서 성립한다. $s \ne 0$이면 $d_n = \deg r > \deg s \ge 0$이고, $s = 0$, 곧 $P_n = \mathbf{o}$이면 $r$은 $0$이 아닌 상수이고 $d_n = 0 = \deg r$이다.

**3의 증명.** (2)에 의해 (1)을 $R = P_n$에 쓸 수 있다.
:::

## 예시와 반례

:::example[무한원점에서 한 걸음]
$R = \mathbf{o}$는 줄인 비가 $(1, 0)$이므로 $(\ast)$를 만족하고 $\operatorname{rdeg}(\mathbf{o}) = 0$입니다. $R \pm Q_0 = \pm Q_0$의 줄인 비는 모두 $(T, 1)$이므로 차수의 합은 $1 + 1 = 2 = 2 \cdot 0 + 2$입니다. 이어서 $R = Q_0$에 쓰면 $\operatorname{rdeg}(2 \cdot Q_0) + 0 = 2 + 2$이므로 $\operatorname{rdeg}(2 \cdot Q_0) = 4$이고, 같은 방법으로 $\operatorname{rdeg}(3 \cdot Q_0) = 2 \cdot 4 + 2 - 1 = 9$입니다. $n \cdot Q_0$의 차수는 $n^2$입니다.
:::

:::example[원소가 5개인 체의 차수표]
$F = \mathbb{Z}_5$, $a = b = 1$일 때 $d_0 = 5$이고 $d_{-1} = 9$입니다. (3)으로 양쪽으로 나아가면 $d_1 = 2 \cdot 5 + 2 - 9 = 3$, $d_2 = 2 \cdot 3 + 2 - 5 = 3$, $d_3 = 2 \cdot 3 + 2 - 3 = 5$, $d_{-2} = 2 \cdot 9 + 2 - 5 = 15$입니다. 증가량 $-6, -4, -2, 0, 2$가 $2$씩 커집니다.
:::

:::counterexample[타원곡선의 조건이 없을 때의 약분]
단계 2에서 $4a^3 + 27b^2 \ne 0$이 빠지면 공통인수가 생길 수 있습니다. $F = \mathbb{Z}_7$, $a = -3$, $b = 2$이면 $4a^3 + 27b^2 = 0$이고 $g = (T - 1)^2(T + 2)$입니다. $\psi = T^4 + 6T^2 - 16T + 9$도 $T = 1$에서 $1 + 6 - 16 + 9 = 0$이므로, $r = T$, $s = 1$을 넣은 $U = 0$, $V = 4g$, $W = \psi$는 모두 $T - 1$로 나누어집니다.
:::

## 확인 질문

:::check[$d_n = d_{n+1}$인 $n$이 있으면 $d_{n-1}$과 $d_{n+2}$는 어떤 관계인가?]
(3)을 $n$과 $n + 1$에 쓰면 $d_{n-1} = 2d_n + 2 - d_{n+1} = d_n + 2$이고 $d_{n+2} = 2d_{n+1} + 2 - d_n = d_n + 2$이므로 같습니다. 이차식의 대칭축이 $n + \frac{1}{2}$에 있는 경우입니다. 위의 차수표에서 $d_1 = d_2 = 3$, $d_0 = d_3 = 5$가 그렇습니다.
:::

:::check[단계 6에서 $\deg A \le \deg B$라고 가정했을 때, $D = 0$일 가능성은 어디에서 없어지는가?]
$AD \ne 0$이라는 데서입니다. $BC$의 차수가 $AD + BC$의 차수보다 크거나 $AD + BC = 0$이므로 $AD$가 $BC$의 최고차항을 지워야 하고, 그러려면 $D \ne 0$이어야 합니다. 곧 $R - Q_0 \ne \mathbf{o}$입니다.
:::
