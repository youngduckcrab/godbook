---
title: 회전의 에르고딕성
title_en: Ergodicity of Rotations
aliases: [무리수 회전의 에르고딕성, 무리수 회전의 고른 등분포, ergodicity of irrational rotation, uniform equidistribution of irrational rotations]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37E10", "11K06"]
level: undergrad
summary: "단위구간을 무리수만큼 돌릴 때 점이 구간 유한 개의 합집합에 들르는 비율이 그 길이로 가고, 다가가는 빠르기를 출발점에 관계없이 잡을 수 있음을 증명한다. 따라서 회전이 에르고딕인 것은 정확히 무리수만큼 돌릴 때이다."
requires: [measure-preserving-map, measure-preserving-map-examples, ergodic-map, algebra-of-intervals-in-unit-interval, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, null-set-of-reals, equidistribution-of-irrational-rotations, equidistributed-sequence, rational-and-irrational-numbers, floor-function, archimedean-property, limit-of-sum-and-product, natural-logarithm, laws-of-logarithm, leading-digits-of-powers]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "8.1.1소절, Exercise 8.4, Theorem 8.2 (p.45), 9절 Theorem 9.1 (p.49), 9.1절 Corollary 9.3 (pp.51–52), 1.2.5소절 (p.7)"
    checked: original
    note: "출처는 원 ℝ/ℤ 위의 하르 측도에서 α 가 무리수이면 회전이 에르고딕임을, 회전으로 바뀌지 않는 L² 함수의 푸리에 계수를 비교해 증명하고, 유리수이면 에르고딕이 아님을 연습문제로 둔다. 이 항목은 구간 유한 개의 합집합과 길이만 쓰며, 이미 증명한 수열 nα + β 의 등분포에서 출발한다. Corollary 9.3 은 무리수 회전이 유일 에르고딕이라는 것이고, Theorem 9.1 에 의해 연속함수의 시간 평균이 상수로 고르게 수렴한다는 말과 같다. (1)은 연속함수 대신 구간의 합집합과 단순함수에서 고른 수렴을 말한다. 1.2.5소절은 2의 거듭제곱의 첫째 자리가 k 인 비율이 log₁₀((k+1)/k) 로 간다고 증명 없이 적으며, 예시 '처음 수를 바꾼 2배 늘리기의 첫째 자리'에서 c = 1 인 경우가 여기서 k = 1 인 경우이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Proposition C.4 (p.227)와 그 증명 (p.229)"
    checked: original
    note: "출처는 회전이 에르고딕인 것이 각을 2π 로 나눈 수가 무리수인 것과 같다고 진술하고 푸리에 급수로 증명한다. (3)의 (a)와 (b)가 같다는 것에 해당한다."
  - ref: mathlib4-ergodic-theory
    loc: "ergodic_add_left (Dynamics/Ergodic/AddCircleAdd.lean:29)"
    checked: original
    note: "둘레가 p 인 원에서 a 를 더하는 사상이 에르고딕인 것은 정확히 a 의 차수가 무한일 때라는 정리이다. 출처는 궤도가 조밀하다는 것에서 끌어낸다."
  - ref: ryzhikov-ergodic-transformations
    loc: "1절 Introduction 의 Example of ergodic transformation (p.2)"
    checked: original
    note: "[0, 1) 에서 a 를 더해 소수 부분을 취하는 변환이 에르고딕인 것은 정확히 a 가 무리수일 때라고 적고, 밀도가 높은 짧은 구간을 쓰는 증명의 힌트를 준다."
  - ref: shi-ergodic-theory-notes
    loc: "Example 2.6 (p.5)"
    checked: original
    note: "n차원 토러스의 평행이동이 에르고딕인 것은 정확히 1 과 이동량의 좌표들이 유리수 위에서 일차독립일 때라는 예이다. n = 1 이면 (3)의 (a)와 (b)가 같다는 것이다. 출처는 푸리에 급수의 기저가 고유함수라는 것으로 설명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
구간 유한 개의 합집합 전체 $\mathcal{I}$와 길이 $\lambda$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 것이고, 회전 $R_\alpha$는 [[measure-preserving-map-examples|보측변환의 예]], 시간 평균 $\operatorname{Av}_n f$와 방문 비율은 [[measure-preserving-map|보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]]의 것이다. $\mathcal{I}$-단순함수와 $\int f\,d\lambda$, $\lVert f \rVert_\infty$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이고, 실수 $c$는 값이 $c$인 상수함수도 나타낸다. 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 아래에서 $\alpha$는 실수이고 시간 평균은 모두 $R_\alpha$에 대한 것이다. $R_\alpha$는 $([0, 1), \mathcal{I}, \lambda)$의 보측변환이다.

1. (고른 수렴) $\alpha$가 무리수라 하자.
   - (i) $A \in \mathcal{I}$이고 $\varepsilon$이 양의 실수이면 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$과 모든 $x \in [0, 1)$에서
     $$
     |\operatorname{Av}_n \chi_A(x) - \lambda(A)| < \varepsilon
     $$
     이다. $N$은 $x$에 따라 달라지지 않는다. 곧 $\lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$는 $0$으로 수렴한다. 특히 모든 $x \in [0, 1)$에서 $A$의 방문 비율 $\operatorname{Av}_n \chi_A(x)$는 $\lambda(A)$로 수렴한다.
   - (ii) $f$가 $\mathcal{I}$-단순함수이면 $\lVert \operatorname{Av}_n f - \int f\,d\lambda \rVert_\infty$는 $0$으로 수렴한다.
2. (유리수만큼 돌릴 때) $\alpha = \dfrac{p}{q}$이고 $p$는 정수, $q$는 자연수라 하자.
   $$
   E = \bigcup_{j=0}^{q-1} \Bigl[\frac{2j}{2q},\ \frac{2j + 1}{2q}\Bigr)
   $$
   로 두면 $E \in \mathcal{I}$, $R_\alpha^{-1}(E) = E$이고 $\lambda(E) = \dfrac{1}{2}$이다. 모든 자연수 $n$에서 $\operatorname{Av}_n \chi_E(x)$는 $x \in E$이면 $1$, $x \notin E$이면 $0$이다.
3. (정확히 무리수일 때) 다음 넷은 서로 같은 말이다.
   - (a) $\alpha$는 무리수이다.
   - (b) $R_\alpha$는 에르고딕이다.
   - (c) 모든 $A \in \mathcal{I}$에서 $\lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$가 $0$으로 수렴한다.
   - (d) $x \in [0, 1)$ 가운데, 모든 $A \in \mathcal{I}$에서 $\operatorname{Av}_n \chi_A(x)$가 $\lambda(A)$로 수렴하는 것이 있다.
:::

:::english
The family $\mathcal{I}$ of all unions of finitely many intervals in $[0, 1)$ with the length $\lambda$, the rotation $R_\alpha$, the time averages $\operatorname{Av}_n f$ and visit frequencies, ergodic maps, and $\mathcal{I}$-simple functions with $\int f\,d\lambda$ and $\lVert f \rVert_\infty$ are as defined earlier on this site; a real number $c$ also denotes the constant function with value $c$. Rational and irrational numbers are as defined earlier. Below, $\alpha$ is a real number and all time averages are taken with respect to $R_\alpha$. The map $R_\alpha$ is a measure-preserving map of $([0, 1), \mathcal{I}, \lambda)$.

1. (Uniform convergence) Let $\alpha$ be irrational.
   - (i) If $A \in \mathcal{I}$ and $\varepsilon$ is a positive real number, then there is a natural number $N$ such that
     $$
     |\operatorname{Av}_n \chi_A(x) - \lambda(A)| < \varepsilon
     $$
     for every natural number $n \ge N$ and every $x \in [0, 1)$. The number $N$ does not depend on $x$. In other words, $\lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$ converges to $0$. In particular, for every $x \in [0, 1)$ the visit frequency $\operatorname{Av}_n \chi_A(x)$ of $A$ converges to $\lambda(A)$.
   - (ii) If $f$ is an $\mathcal{I}$-simple function, then $\lVert \operatorname{Av}_n f - \int f\,d\lambda \rVert_\infty$ converges to $0$.
2. (Rational rotations) Let $\alpha = \dfrac{p}{q}$ with $p$ an integer and $q$ a natural number, and put
   $$
   E = \bigcup_{j=0}^{q-1} \Bigl[\frac{2j}{2q},\ \frac{2j + 1}{2q}\Bigr).
   $$
   Then $E \in \mathcal{I}$, $R_\alpha^{-1}(E) = E$ and $\lambda(E) = \dfrac{1}{2}$. For every natural number $n$, $\operatorname{Av}_n \chi_E(x)$ is $1$ if $x \in E$ and $0$ if $x \notin E$.
3. (Exactly the irrational case) The following four are equivalent.
   - (a) $\alpha$ is irrational.
   - (b) $R_\alpha$ is ergodic.
   - (c) For every $A \in \mathcal{I}$, $\lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$ converges to $0$.
   - (d) There is an $x \in [0, 1)$ such that $\operatorname{Av}_n \chi_A(x)$ converges to $\lambda(A)$ for every $A \in \mathcal{I}$.
:::

## 직관

둘레가 $1$인 원형 트랙을 한 걸음에 $\alpha$씩 걷는 사람을 생각해 봅시다. 트랙의 한 구간 $A$에 색을 칠해 두고, 발자국 가운데 색칠한 곳에 찍힌 것의 비율을 셉니다. $\alpha$가 무리수이면 이 비율은 $A$의 길이로 갑니다. 출발점으로 되돌아오는 일이 없을 뿐 아니라, 발자국이 어느 한곳에 치우쳐 쌓이지도 않습니다. 출발점 하나를 정했을 때의 이 사실이 $n\alpha + \beta$의 등분포입니다.

(1)은 여기에 한 가지를 더합니다. "충분히 오래"가 얼마인지를 출발점과 상관없이 정할 수 있다는 것입니다. 출발점을 조금 옮기면 발자국 전체가 똑같이 조금 옮겨질 뿐입니다. 그래서 트랙에 촘촘히 놓은 유한 개의 출발점만 살펴보면, 나머지 출발점의 발자국은 가까운 것의 발자국을 조금 민 것이므로 색칠한 구간을 살짝 넓혀 셈할 수 있습니다.

에르고딕이라는 말이 요구하는 것은 평균적인 출발점에서의 수렴입니다. 회전에서는 예외인 출발점이 하나도 없습니다. (2)는 유리수에서 무엇이 달라지는지를 보여 줍니다. $\alpha = \tfrac{p}{q}$이면 트랙을 길이가 $\tfrac{1}{2q}$인 조각으로 나누어 번갈아 색칠했을 때, 색칠한 곳에서 출발한 사람은 언제까지나 색칠한 곳만 밟습니다.

## 증명

:::idea
구간의 경우 방문 비율을 위에서만 누른다. 출발점을 $\tfrac{1}{M}$의 배수 $M$개로 바꾸면 구간을 $\tfrac{1}{M}$만큼 넓히는 것과 원의 이음매 옆 길이 $\tfrac{1}{M}$인 구간을 더 세는 것으로 충분하고, $M$개의 수열에는 이미 아는 등분포를 쓴다. 아래에서 누르는 것은 여집합에 같은 어림을 써서 얻는다.
:::

:::hint
$x = \tfrac{j}{M} + s$이고 $0 \le s < \tfrac{1}{M}$이라 하자. $R_\alpha^k(x)$와 $R_\alpha^k(\tfrac{j}{M})$은 어떻게 다른가? $1$을 넘어 감기는 경우를 빠뜨리지 말 것.
:::

:::hint
방문 비율이 $\lambda(A) + \varepsilon$보다 작다는 것을 모든 $A$에서 알면, $[0, 1) - A$에 써서 무엇을 얻는가?
:::

:::proof
[[measure-preserving-map-examples|보측변환의 예]]의 (1)의 (iii)에 의해 $0$ 이상인 모든 정수 $k$와 $x \in [0, 1)$에서
$$
R_\alpha^k(x) = x + k\alpha - \lfloor x + k\alpha \rfloor
$$
이다. $R_\alpha$가 보측변환이라는 것은 그 (1)의 (ii)이다. [[measure-preserving-map|보측변환]]의 (6)의 (i)에 의해 $\operatorname{Av}_n \chi_A(x)$는 $0 \le k < n$이고 $R_\alpha^k(x) \in A$인 정수 $k$의 개수를 $n$으로 나눈 것이다.

**(1)** (i) *첫째 단계: 구간을 위에서 누르기.* $0 \le a \le b \le 1$, $A = [a, b)$이고 $\varepsilon > 0$이라 하자. 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$과 모든 $x \in [0, 1)$에서
$$
\operatorname{Av}_n \chi_A(x) < \lambda(A) + \varepsilon
$$
임을 보인다. $a = b$이면 $A = \emptyset$이고 왼쪽은 $0$이므로 $N = 1$로 된다. $a < b$라 하자. $\tfrac{3}{M} \le \varepsilon$인 자연수 $M$을 잡고([[archimedean-property|아르키메데스 성질]]의 (3)), $0 \le j < M$인 정수 $j$마다 $x_j = \tfrac{j}{M}$이라 하자. $a' = \max\{a - \tfrac{1}{M}, 0\}$으로 두면 $0 \le a' < b \le 1$이고 $b - a' \le b - a + \tfrac{1}{M}$이다.

$x \in [0, 1)$에 대하여 $j = \lfloor Mx \rfloor$, $s = x - x_j$로 두면 $0 \le j < M$이고 $0 \le s < \tfrac{1}{M}$이다. $k \ge 0$에 대하여 $t = R_\alpha^k(x_j)$, $y = R_\alpha^k(x)$라 하자. $y - (t + s)$는 정수이고 $0 \le y < 1$, $0 \le t + s < 2$이므로 $y = t + s$이거나 $y = t + s - 1$이다. $y \in A$라 하자.

- $y = t + s$이면 $t \le y < b$이고 $t = y - s > a - \tfrac{1}{M}$이며 $t \ge 0$이므로 $t \in [a', b)$이다.
- $y = t + s - 1$이면 $t = y + 1 - s > 1 - \tfrac{1}{M}$이므로 $t \in [1 - \tfrac{1}{M}, 1)$이다.

그러므로 모든 $n$에서
$$
\begin{aligned}
&\operatorname{Av}_n \chi_A(x) \\
&\quad \le \operatorname{Av}_n \chi_{[a', b)}(x_j) \\
&\qquad + \operatorname{Av}_n \chi_{[1 - 1/M, 1)}(x_j)
\end{aligned}
$$
이다.

$j$를 고정하자. $m$번째 항이 $m\alpha + (x_j - \alpha)$인 수열은 [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)에 의해 법 $1$로 등분포이고, 이 항에서 바닥을 뺀 것은 $R_\alpha^{m-1}(x_j)$이다. 따라서 [[equidistributed-sequence|법 1로 등분포인 수열]]의 정의에 의해, $n$이 커질 때 $\operatorname{Av}_n \chi_{[a', b)}(x_j)$는 $b - a'$으로, $\operatorname{Av}_n \chi_{[1 - 1/M, 1)}(x_j)$는 $\tfrac{1}{M}$로 수렴한다. $j$는 $M$개뿐이므로 자연수 $N$이 있어, $n \ge N$이면 모든 $j$에서 두 수가 저마다 극한에 $\tfrac{1}{2M}$을 더한 것보다 작다. 이때 모든 $x \in [0, 1)$에서
$$
\begin{aligned}
&\operatorname{Av}_n \chi_A(x) \\
&\quad < (b - a') + \frac{1}{M} + \frac{1}{M} \\
&\quad \le (b - a) + \frac{3}{M} \\
&\quad \le \lambda(A) + \varepsilon
\end{aligned}
$$
이다.

*둘째 단계: $\mathcal{I}$의 모든 원소.* $A \in \mathcal{I}$의 구간 조각을 $A_1, \dots, A_r$라 하자([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iii)). $r = 0$이면 $A = \emptyset$이고 $\operatorname{Av}_n \chi_A = 0$이다. $r \ge 1$이면 $\chi_A = \chi_{A_1} + \dots + \chi_{A_r}$이고 $\lambda(A) = \lambda(A_1) + \dots + \lambda(A_r)$이다. 첫째 단계를 $A_i$와 $\tfrac{\varepsilon}{r}$에 쓰고 더하면, 충분히 큰 모든 $n$과 모든 $x$에서 $\operatorname{Av}_n \chi_A(x) < \lambda(A) + \varepsilon$이다.

*셋째 단계: 아래에서 누르기.* $A' = [0, 1) - A$라 하자. $A' \in \mathcal{I}$이고 $\lambda(A') = 1 - \lambda(A)$이며 $\operatorname{Av}_n \chi_{A'} = 1 - \operatorname{Av}_n \chi_A$이다. 둘째 단계를 $A'$에 쓰면 충분히 큰 모든 $n$과 모든 $x$에서 $1 - \operatorname{Av}_n \chi_A(x) < 1 - \lambda(A) + \varepsilon$, 곧 $\operatorname{Av}_n \chi_A(x) > \lambda(A) - \varepsilon$이다. 두 어림을 합하면 첫 문장이 나온다.

$\operatorname{Av}_n \chi_A - \lambda(A)$는 단순함수이므로(보측변환의 (6)의 (ii)) $\lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$는 $|\operatorname{Av}_n \chi_A(x) - \lambda(A)|$의 최댓값이고, 첫 문장은 이것이 $0$으로 수렴한다는 말과 같다.

(ii) $f = \sum_{c \in f([0, 1))} c\,\chi_{\{f = c\}}$이고 $\int f\,d\lambda = \sum_{c} c\,\lambda(\{f = c\})$이다. 시간 평균은 선형이므로(보측변환의 (6)의 (i)) [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
&\Bigl\lVert \operatorname{Av}_n f - \int f\,d\lambda \Bigr\rVert_\infty \\
&\quad \le \sum_{c \in f([0, 1))} |c|\,\bigl\lVert \operatorname{Av}_n \chi_{\{f = c\}} \\
&\qquad\qquad - \lambda(\{f = c\}) \bigr\rVert_\infty
\end{aligned}
$$
이다. $f([0, 1))$은 유한집합이고 $\{f = c\} \in \mathcal{I}$이므로 (i)에 의해 오른쪽은 $0$으로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]).

**(2)** $E$는 서로소인 $q$개의 구간의 합집합이고 저마다 길이가 $\tfrac{1}{2q}$이므로 $E \in \mathcal{I}$, $\lambda(E) = \tfrac{1}{2}$이다. $x \in [0, 1)$이면 $j = \lfloor qx \rfloor$는 $0 \le j \le q - 1$인 정수이고, $x$는 $\bigl[\tfrac{j}{q}, \tfrac{j+1}{q}\bigr)$에 든다. 따라서 $x \in E$인 것은 정확히 $qx - \lfloor qx \rfloor < \tfrac{1}{2}$일 때이다. $y = R_\alpha(x)$이면 $qy = qx + p - q \lfloor x + \alpha \rfloor$이고 $qy - qx$는 정수이므로 [[floor-function|바닥 함수]]의 (2)에 의해 $qy - \lfloor qy \rfloor = qx - \lfloor qx \rfloor$이다. 그러므로 $R_\alpha(x) \in E$인 것은 정확히 $x \in E$일 때이고, $R_\alpha^{-1}(E) = E$이다. 따라서 $x$가 $E$에 들면 궤도의 모든 점이 $E$에 들고, 들지 않으면 하나도 들지 않는다.

**(3)** (a)이면 (b)이다. $f$가 $\mathcal{I}$-단순함수이면 단순함수의 (3)의 (iv)에 의해 $\lVert \operatorname{Av}_n f - \int f\,d\lambda \rVert_1 \le \lVert \operatorname{Av}_n f - \int f\,d\lambda \rVert_\infty$이고, (1)의 (ii)에 의해 오른쪽은 $0$으로 수렴한다. [[ergodic-map|에르고딕 보측변환]]의 (2)의 (d)에 의해 $R_\alpha$는 에르고딕이다.

(b)이면 (a)이다. $\alpha$가 유리수이면 $\alpha = \tfrac{p}{q}$인 정수 $p$와 자연수 $q$가 있다. (2)의 $E$는 $R_\alpha^{-1}(E) = E$이고 길이가 $\tfrac{1}{2}$이므로 에르고딕 보측변환의 (4)의 (iii)에 의해 $R_\alpha$는 에르고딕이 아니다.

(a)이면 (c)인 것은 (1)의 (i)이다. (c)이면 모든 $x$에서 $|\operatorname{Av}_n \chi_A(x) - \lambda(A)| \le \lVert \operatorname{Av}_n \chi_A - \lambda(A) \rVert_\infty$이므로 (d)가 성립한다. (d)이면 (a)이다. $\alpha$가 유리수이면 (2)에 의해 어느 $x$에서도 $\operatorname{Av}_n \chi_E(x)$는 $0$이나 $1$로 일정해서 $\lambda(E) = \tfrac{1}{2}$로 수렴하지 않는다.
:::

## 예시와 반례

:::example[처음 수를 바꾼 2배 늘리기의 첫째 자리]
$1 \le c < 10$인 실수 $c$에서 시작해 $c, 2c, 4c, 8c, \dots$를 적습니다. 십진법으로 $1$로 시작하는 수, 곧 어떤 정수 $s \ge 0$에 대하여 $10^s \le 2^k c < 2 \cdot 10^s$인 것의 비율을 셉니다. $\alpha = \tfrac{\ln 2}{\ln 10}$, $x = \tfrac{\ln c}{\ln 10}$으로 두면 $\alpha$는 무리수이고([[leading-digits-of-powers|2의 거듭제곱의 첫째 자리 숫자]]의 (2)) $x \in [0, 1)$입니다. [[laws-of-logarithm|로그의 성질]]의 (1), (3)과 $\ln$이 순증가라는 것([[natural-logarithm|자연로그]]의 (3))에 의해 위의 부등식은 $s \le x + k\alpha < s + \alpha$와 같습니다. $\alpha < 1$이므로 이런 $s$가 있는 것은 정확히 $R_\alpha^k(x) \in [0, \alpha)$일 때입니다.

그러므로 (1)의 (i)에 의해 비율은 $c$가 무엇이든 $\alpha$, 약 $0.301$로 갑니다. 얼마나 오래 세어야 하는지도 $c$와 관계없이 정할 수 있습니다. $c = 7$이면 처음 열 개는 $7$, $14$, $28$, $56$, $112$, $224$, $448$, $896$, $1792$, $3584$이고 $1$로 시작하는 것은 $14$, $112$, $1792$의 셋입니다.
:::

:::counterexample[5분의 2만큼 돌리기]
$\alpha = \tfrac{2}{5}$이고 $A = [0, \tfrac{1}{10})$이라 합시다. $0$의 궤도는 $0, \tfrac{2}{5}, \tfrac{4}{5}, \tfrac{1}{5}, \tfrac{3}{5}$을 되풀이하므로 $A$의 방문 비율은 $\tfrac{1}{5}$로 갑니다. $\tfrac{3}{20}$의 궤도는 $\tfrac{3}{20}, \tfrac{11}{20}, \tfrac{19}{20}, \tfrac{7}{20}, \tfrac{15}{20}$을 되풀이하므로 $A$에 한 번도 들르지 않습니다. 비율의 극한은 있지만 출발점에 따라 다르고, 둘 다 $\lambda(A) = \tfrac{1}{10}$이 아닙니다.

그런데 $B = [0, \tfrac{1}{5})$이면 모든 출발점에서 비율이 $\tfrac{1}{5} = \lambda(B)$로 갑니다. 다섯 점이 $\tfrac{1}{5}$ 간격으로 놓이므로 꼭 하나가 $B$에 들기 때문입니다. 한 집합에서 비율이 맞는다고 해서 (3)의 (c)가 성립하지는 않습니다.
:::

:::counterexample[구간의 합집합이 아닌 집합]
$\alpha$가 무리수이고 $F = \{R_\alpha^k(0) : k \ge 0\}$이라 합시다. $F$는 가산이므로 [[null-set-of-reals|ℝ 의 영집합]]의 (3)에 의해 영집합이고, [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (5)에 의해 $\lambda$-영집합입니다. 그러나 $0$에서 출발하면 모든 $n$에서 $\operatorname{Av}_n \chi_F(0) = 1$입니다. 공집합이 아닌 $\mathcal{I}$의 원소는 길이가 양수이므로 $F$는 $\mathcal{I}$의 원소가 아닙니다. (1)이 모든 출발점에 대해 말할 수 있는 것은 $A$를 $\mathcal{I}$에서 고르기 때문입니다.
:::

## 확인 질문

:::check[$\alpha$가 무리수이면 $R_\alpha^2$도 에르고딕인가?]
그렇습니다. $R_\alpha^2 = R_{2\alpha}$이고, $2\alpha$가 유리수라면 그 절반인 $\alpha$도 유리수이므로 $2\alpha$는 무리수입니다. (3)에 의해 $R_{2\alpha}$는 에르고딕입니다. 두 점을 맞바꾸는 변환은 에르고딕이지만 두 번 되풀이하면 항등함수가 되어 에르고딕이 아닙니다. 무리수 회전에서는 그런 일이 없고, 같은 까닭으로 모든 자연수 $m$에서 $R_\alpha^m$이 에르고딕입니다.
:::

:::check[$\alpha$가 무리수이고 $A \in \mathcal{I}$가 공집합이 아니면, 어디서 출발하든 정해진 횟수 안에 $A$에 들르는가?]
그렇습니다. $A \ne \emptyset$이면 $\lambda(A) > 0$입니다. $\varepsilon = \lambda(A)$로 (1)의 (i)을 쓰면 자연수 $N$이 있어 모든 $x \in [0, 1)$에서 $\operatorname{Av}_N \chi_A(x) > 0$입니다. 곧 어느 $x$에서 출발해도 $x, R_\alpha(x), \dots, R_\alpha^{N-1}(x)$ 가운데 적어도 하나가 $A$에 듭니다. $N$은 $A$와 $\alpha$에 따라 달라지지만 $x$에 따라서는 달라지지 않습니다.
:::
