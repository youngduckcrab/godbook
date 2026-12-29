---
title: 회전은 약한 섞임이 아니다
title_en: Rotations Are Not Weakly Mixing
aliases: [무리수 회전과 약한 섞임, 약한 섞임이 아닌 에르고딕 변환, 회전의 곱, irrational rotation is not weakly mixing, ergodic but not weakly mixing, product of rotations]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37E10", "11K06"]
level: undergrad
summary: "단위구간의 회전은 얼마만큼 돌리든 약한 섞임이 아님을 증명한다. 무리수만큼 돌릴 때 길이가 1/2 인 구간의 상관과 1/4 의 차의 평균은 1/8 로 가고, 상관의 제곱의 평균은 1/16 이 아니라 1/12 로 간다. 따라서 무리수 회전은 에르고딕이지만 약한 섞임이 아니다."
requires: [weakly-mixing-map, weak-mixing-by-products, mixing-map, ergodic-map, ergodicity-of-circle-rotation, product-of-set-algebra-probabilities, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, multiplication-by-b-is-mixing, bernoulli-shift-is-mixing, markov-shift-ergodicity, ergodic-and-regular-chains, zero-density-lemma, equidistributed-sequence, equidistribution-of-irrational-rotations, periodic-function, rational-and-irrational-numbers, floor-function, riemann-integral, riemann-integral-examples, additivity-of-the-integral, linearity-of-the-integral, continuity-of-sum-and-product]
proof: full
sources:
  - ref: ryzhikov-ergodic-transformations
    loc: "1절 Introduction (p.3)"
    checked: original
    note: "출처는 원의 회전이 약한 섞임이 아니라고 적고, 짧은 구간이 회전으로 옮겨진 뒤에 멀리 떨어진 두 구간과 동시에 만날 수 없다는 까닭을 든다. 확인 질문 '짧은 구간 하나만 보고 회전이 약한 섞임이 아님을 보일 수 있는가?'는 이 까닭을 구간을 정해 증명한 것이다. (1)과 (2)는 상관의 식에서 극한을 직접 셈한 것이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Definition C.11 다음의 문장 (p.230)"
    checked: original
    note: "무리수 회전은 에르고딕이지만 약하게 섞이지도 않는다고 적고, 작은 두 구간의 상관이 0 과 0 이 아닌 값 사이를 계속 오간다는 설명을 붙인다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 2, Example 2.6 (p.5), Week 5, Theorem 5.5 (p.11)"
    checked: original
    note: "Theorem 5.5 는 약한 섞임인 것이 T 를 합성하는 작용소에 상수가 아닌 고유함수가 없는 것과 같다고 증명 없이 적고, Example 2.6 은 토러스의 평행이동에서 푸리에 기저의 함수들이 고유함수임을 보인다. 둘을 합치면 (3)의 첫 문장, 곧 회전이 약한 섞임이 아니라는 것이 나온다. 이 항목은 고유함수 대신 구간의 상관을 셈한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
구간 유한 개의 합집합 전체 $\mathcal{I}$와 길이 $\lambda$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]], 회전 $R_\alpha$는 [[measure-preserving-map-examples|보측변환의 예]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 에르고딕은 [[ergodic-map|에르고딕 보측변환]], 약한 섞임은 [[weakly-mixing-map|약한 섞임 보측변환]], $\mathcal{I} \otimes \mathcal{I}$, $\lambda \times \lambda$와 $R_\alpha \times R_\alpha$는 [[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 것이고, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. $\alpha$는 실수이고 $R_\alpha$는 $([0, 1), \mathcal{I}, \lambda)$의 보측변환으로 본다. $A = [0, \tfrac{1}{2})$로 두고, $0$ 이상인 정수 $k$에 대하여 $s_k = \lambda(A \cap R_\alpha^{-k}(A))$라 하자. [[mixing-map|섞임 보측변환]]의 (5)의 (ii)에 의해
$$
s_k = \Bigl| \tfrac{1}{2} - \bigl(k\alpha - \lfloor k\alpha \rfloor\bigr) \Bigr|
$$
이고 $\lambda(A)^2 = \tfrac{1}{4}$이다. 다음이 성립한다.

1. (무리수만큼 돌릴 때) $\alpha$가 무리수이면
   $$
   \begin{aligned}
   \lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl|s_k - \tfrac{1}{4}\bigr| &= \frac{1}{8}, \\
   \lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} s_k^2 &= \frac{1}{12}
   \end{aligned}
   $$
   이다.
2. (유리수만큼 돌릴 때) $\alpha = \dfrac{p}{q}$이고 $p$는 정수, $q$는 자연수라 하자. $p$와 $q$가 서로소가 아니어도 된다. 그러면
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl|s_k - \tfrac{1}{4}\bigr| \\
   &\qquad = \frac{1}{q} \sum_{k=0}^{q-1} \bigl|s_k - \tfrac{1}{4}\bigr| \ge \frac{1}{4q}
   \end{aligned}
   $$
   이다. 특히 $\alpha$가 정수이면(예를 들어 $\alpha = 0$이면) $R_\alpha$는 항등함수이고 극한은 $\tfrac{1}{4}$이다.
3. (약한 섞임이 아니다) 어떤 실수 $\alpha$에서도 $R_\alpha$는 약한 섞임이 아니고, $R_\alpha \times R_\alpha$는 에르고딕이 아니다. $\alpha$가 무리수이면 $R_\alpha$는 에르고딕이지만 약한 섞임이 아니다. 이때 직사각형 $A \times A$와 $A \times A$의 $R_\alpha \times R_\alpha$에서의 상관의 평균은 $\tfrac{1}{12}$로 수렴하고, 이것은 확률의 곱 $\tfrac{1}{16}$이 아니다.
:::

:::english
The family $\mathcal{I}$ of all unions of finitely many intervals in $[0, 1)$ with the length $\lambda$, the rotation $R_\alpha$, the floor $\lfloor x \rfloor$, ergodic maps, weakly mixing maps, the algebra of sets $\mathcal{I} \otimes \mathcal{I}$ with $\lambda \times \lambda$ and $R_\alpha \times R_\alpha$, and rational and irrational numbers are as defined earlier on this site. Let $\alpha$ be a real number, and regard $R_\alpha$ as a measure-preserving map of $([0, 1), \mathcal{I}, \lambda)$. Put $A = [0, \tfrac{1}{2})$ and $s_k = \lambda(A \cap R_\alpha^{-k}(A))$ for integers $k \ge 0$. By part (5)(ii) of the entry on mixing maps,
$$
s_k = \Bigl| \tfrac{1}{2} - \bigl(k\alpha - \lfloor k\alpha \rfloor\bigr) \Bigr|,
$$
and $\lambda(A)^2 = \tfrac{1}{4}$. The following hold.

1. (Irrational rotations) If $\alpha$ is irrational, then
   $$
   \begin{aligned}
   \lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl|s_k - \tfrac{1}{4}\bigr| &= \frac{1}{8}, \\
   \lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} s_k^2 &= \frac{1}{12}.
   \end{aligned}
   $$
2. (Rational rotations) Let $\alpha = \dfrac{p}{q}$ with $p$ an integer and $q$ a natural number, not necessarily coprime. Then
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} \bigl|s_k - \tfrac{1}{4}\bigr| \\
   &\qquad = \frac{1}{q} \sum_{k=0}^{q-1} \bigl|s_k - \tfrac{1}{4}\bigr| \ge \frac{1}{4q}.
   \end{aligned}
   $$
   In particular, if $\alpha$ is an integer (for instance $\alpha = 0$), then $R_\alpha$ is the identity map and the limit is $\tfrac{1}{4}$.
3. (Not weakly mixing) For no real number $\alpha$ is $R_\alpha$ weakly mixing, and for no real number $\alpha$ is $R_\alpha \times R_\alpha$ ergodic. If $\alpha$ is irrational, $R_\alpha$ is ergodic but not weakly mixing. In that case the averages of the correlations of the rectangle $A \times A$ with itself under $R_\alpha \times R_\alpha$ converge to $\tfrac{1}{12}$, which is not the product $\tfrac{1}{16}$ of the probabilities.
:::

## 직관

원판의 절반을 칠하고 돌린다고 합시다. 돌린 뒤의 칠한 곳이 처음에 칠한 곳과 얼마나 겹치는지가 $s_k$입니다. 원판은 모양을 바꾸지 않고 돌기만 하므로 겹치는 정도는 돌아간 각도만으로 정해집니다. 거의 한 바퀴를 돌았으면 거의 다 겹치고, 반 바퀴쯤 돌았으면 거의 겹치지 않습니다. 무리수만큼 돌리면 각도는 고르게 나오므로, 겹치는 정도도 $0$과 $\tfrac{1}{2}$ 사이의 값을 고르게 지납니다.

평균하면 $\tfrac{1}{4}$입니다. 무리수 회전은 에르고딕이므로 그래야 합니다. 그러나 $\tfrac{1}{4}$에서 벗어난 크기는 줄어들지 않고 평균 $\tfrac{1}{8}$만큼 계속 남습니다. 예외가 드물어지는 일이 없으므로 약한 섞임이 아닙니다.

두 점을 나란히 돌리면 까닭이 더 분명합니다. $x$와 $y$를 같은 각도만큼 돌리면 둘 사이의 간격이 바뀌지 않습니다. 간격이 좁은 짝은 언제까지나 좁은 간격을 지키므로, 짝 전체가 정사각형 $[0, 1) \times [0, 1)$을 고르게 돌아다닐 수 없습니다.

## 증명

:::idea
$s_k$는 $k\alpha$에서 바닥을 뺀 수의 함수이다. 이 함수를 $1$-주기로 늘이면 연속이므로, $k\alpha$의 등분포에서 평균의 극한은 $[0, 1]$ 위의 적분이 된다. 유리수이면 수열 $(s_k)$가 되풀이된다.
:::

:::hint
$0 \le t \le 1$에서 $\bigl| |\tfrac{1}{2} - t| - \tfrac{1}{4} \bigr|$의 그래프는 넓이가 같은 직각삼각형 네 개를 만든다.
:::

:::proof
**(1)** $0 \le t \le 1$에서
$$
\begin{aligned}
g_1(t) &= \Bigl| \bigl|\tfrac{1}{2} - t\bigr| - \tfrac{1}{4} \Bigr|, \\
g_2(t) &= \bigl(\tfrac{1}{2} - t\bigr)^2
\end{aligned}
$$
으로 정한다. $g_1$, $g_2$는 연속이고([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)) $g_1(0) = g_1(1) = \tfrac{1}{4}$, $g_2(0) = g_2(1) = \tfrac{1}{4}$이다. 따라서 [[periodic-function|주기함수]]의 (1)과 (5)에 의해 그 $1$-주기적 연장 $u_1$, $u_2$는 연속인 $1$-주기 실함수이고, 모든 실수 $x$에서 $u_i(x) = g_i(x - \lfloor x \rfloor)$이다(주기함수의 (4)의 (ii)). 그러므로 $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
u_1(k\alpha) &= \bigl|s_k - \tfrac{1}{4}\bigr|, \\
u_2(k\alpha) &= s_k^2
\end{aligned}
$$
이다. $\alpha$가 무리수이므로 $k$번째 항이 $k\alpha$인 수열은 법 $1$로 등분포이고([[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (2)), [[equidistributed-sequence|법 1로 등분포인 수열]]의 (4)에 의해 $\frac{1}{n} \sum_{k=1}^{n} u_i(k\alpha)$는 $\int_0^1 u_i$로 수렴한다. $u_i(k\alpha)$의 값은 $0$ 이상 $\tfrac{1}{4}$ 이하이므로 [[zero-density-lemma|밀도 0 보조정리]]의 (5)에 의해 $\frac{1}{n} \sum_{k=0}^{n-1} u_i(k\alpha)$도 같은 수로 수렴한다. $[0, 1]$의 모든 $t$에서 $u_i(t) = g_i(t)$이므로 $\int_0^1 u_i = \int_0^1 g_i$이다. 남은 것은 두 적분이다.

$g_1(t)$는 $[0, \tfrac{1}{4}]$에서 $\tfrac{1}{4} - t$, $[\tfrac{1}{4}, \tfrac{1}{2}]$에서 $t - \tfrac{1}{4}$, $[\tfrac{1}{2}, \tfrac{3}{4}]$에서 $\tfrac{3}{4} - t$, $[\tfrac{3}{4}, 1]$에서 $t - \tfrac{3}{4}$이다. [[riemann-integral-examples|리만 적분의 예]]의 (1)에 의해 네 구간의 적분은 모두 $\tfrac{1}{32}$이다. 예를 들어 첫 구간에서는 $-\tfrac{1}{2} \cdot \tfrac{1}{16} + \tfrac{1}{4} \cdot \tfrac{1}{4} = \tfrac{1}{32}$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\int_0^1 g_1 = \tfrac{4}{32} = \tfrac{1}{8}$이다.

$g_2(t) = t^2 + \bigl(-t + \tfrac{1}{4}\bigr)$이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)와 리만 적분의 예의 (1), (2)에 의해 $\int_0^1 g_2 = \tfrac{1}{3} - \tfrac{1}{2} + \tfrac{1}{4} = \tfrac{1}{12}$이다.

**(2)** $(k + q)\alpha = k\alpha + p$이고 $p$는 정수이므로 [[floor-function|바닥 함수]]의 (2)에 의해 $s_{k+q} = s_k$이다. $c_k = |s_k - \tfrac{1}{4}|$, $C = \frac{1}{q} \sum_{k=0}^{q-1} c_k$라 하자. $0 \le s_k \le \tfrac{1}{2}$이므로 $0 \le c_k \le \tfrac{1}{4}$이고 $0 \le C \le \tfrac{1}{4}$이다. 이웃한 $q$개의 $c_k$의 합은 언제나 $qC$이다. 자연수 $n$을 $n = mq + r$($m$, $r$은 정수, $m \ge 0$, $0 \le r < q$)로 쓰면 $\sum_{k=0}^{n-1} (c_k - C)$에서 처음 $mq$개의 항의 합은 $0$이고, 남은 $r$개의 항은 절댓값이 저마다 $\tfrac{1}{4}$ 이하이다. 따라서
$$
\biggl| \frac{1}{n} \sum_{k=0}^{n-1} c_k - C \biggr| \le \frac{r}{4n} \le \frac{q}{4n}
$$
이고 평균은 $C$로 수렴한다. $s_0 = \tfrac{1}{2}$이므로 $c_0 = \tfrac{1}{4}$이고, 모든 $c_k$가 $0$ 이상이므로 $C \ge \tfrac{1}{4q}$이다. $\alpha$가 정수이면 $R_\alpha$는 항등함수이고(보측변환의 예의 (1)의 (iii)) $q = 1$로 둘 수 있으므로 $C = c_0 = \tfrac{1}{4}$이다.

**(3)** $\alpha$가 무리수이면 (1)에 의해, 유리수이면 (2)에 의해 $\frac{1}{n} \sum_{k=0}^{n-1} |\lambda(A \cap R_\alpha^{-k}(A)) - \lambda(A)\,\lambda(A)|$의 극한은 $0$이 아니다. 그러므로 $R_\alpha$는 약한 섞임이 아니고, [[weak-mixing-by-products|곱으로 판정하는 약한 섞임]]의 (1)에 의해 $R_\alpha \times R_\alpha$는 에르고딕이 아니다.

$\alpha$가 무리수이면 $R_\alpha$는 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (3)에 의해 에르고딕이다. 두 집합대수 확률공간의 곱의 (4)의 (ii)에 의해 $A \times A$와 $A \times A$의 $k$걸음 뒤의 상관은 $s_k^2$이므로 그 평균은 (1)에 의해 $\tfrac{1}{12}$로 수렴한다. $A \times A$의 확률은 $\tfrac{1}{4}$이므로 확률의 곱은 $\tfrac{1}{16}$이다.
:::

## 예시와 반례

:::example[5분의 2만큼 돌릴 때의 평균]
$\alpha = \tfrac{2}{5}$이면 $k = 0, 1, 2, 3, 4$에서 $k\alpha$에서 바닥을 뺀 수는 $0$, $\tfrac{2}{5}$, $\tfrac{4}{5}$, $\tfrac{1}{5}$, $\tfrac{3}{5}$이고 $s_k$는 $\tfrac{1}{2}$, $\tfrac{1}{10}$, $\tfrac{3}{10}$, $\tfrac{3}{10}$, $\tfrac{1}{10}$입니다. $\tfrac{1}{4}$과의 차는 차례로 $\tfrac{1}{4}$, $\tfrac{3}{20}$, $\tfrac{1}{20}$, $\tfrac{1}{20}$, $\tfrac{3}{20}$이고 합은 $\tfrac{13}{20}$입니다. 그러므로 (2)의 극한은 $\tfrac{13}{100}$입니다. 무리수일 때의 $\tfrac{1}{8} = 0.125$에 가깝지만 같지는 않습니다.
:::

:::counterexample[제자리에 남지만 집합대수 밖에 있는 집합]
두 점 사이의 간격이 지켜진다는 것을 집합으로 적으면
$$
\begin{aligned}
E = \{(x, y) :\ &0 \le x < 1,\ 0 \le y < 1, \\
&y - x - \lfloor y - x \rfloor < \tfrac{1}{2}\}
\end{aligned}
$$
입니다. $R_\alpha(y) - R_\alpha(x)$와 $y - x$의 차는 정수이므로 $(R_\alpha \times R_\alpha)^{-1}(E) = E$입니다. $E$의 확률이 $0$도 $1$도 아니라고 말하고 싶지만, $E$는 $\mathcal{I} \otimes \mathcal{I}$의 원소가 아니어서 $(\lambda \times \lambda)(E)$가 정해지지 않습니다.

실제로 $0 \le x < \tfrac{1}{2}$이면 자른 면은 $E_x = [x, x + \tfrac{1}{2})$이고, 이 구간들은 $x$마다 다릅니다. $\mathcal{I} \otimes \mathcal{I}$의 원소의 자른 면은 유한 가지뿐입니다([[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 (1)의 (i)). 그래서 (3)의 증명은 $E$ 대신 직사각형의 상관을 셈합니다. 이 강의가 에르고딕을 불변인 집합이 아니라 상관의 평균으로 정의한 것이 여기서 쓸모가 있습니다.
:::

:::remark[에르고딕, 약한 섞임, 섞임의 비교]
이 강의에서 다룬 보측변환 몇 가지를 세 성질로 나누면 다음과 같습니다. ○는 그 성질을 갖는다는 뜻이고 ×는 갖지 않는다는 뜻입니다.

| 보측변환 | 에르고딕 | 약한 섞임 | 섞임 |
|---|---|---|---|
| 유리수만큼의 회전 | × | × | × |
| 무리수만큼의 회전 | ○ | × | × |
| 두 상태를 번갈아 오가는 마르코프 시프트 | ○ | × | × |
| $2$ 이상인 정수 $b$의 $b$배 사상 | ○ | ○ | ○ |
| 베르누이 시프트 | ○ | ○ | ○ |
| 정칙 연쇄의 마르코프 시프트 | ○ | ○ | ○ |

회전의 두 줄은 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (3)과 이 항목의 (3), [[weakly-mixing-map|약한 섞임 보측변환]]의 (2)에서 나옵니다. 아래 세 줄은 [[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3), [[bernoulli-shift-is-mixing|베르누이 시프트는 섞임]]의 (2), [[markov-shift-ergodicity|마르코프 시프트가 에르고딕일 때와 섞임일 때]]의 (3)과 약한 섞임 보측변환의 (2)에서 나옵니다. 정칙 연쇄에서는 성분이 모두 양수인 고정 확률벡터를 씁니다.

셋째 줄은 전이행렬이 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 고정 확률벡터가 $(\tfrac{1}{2}, \tfrac{1}{2})$인 경우입니다. 두 상태 사이를 서로 오갈 수 있으므로 [[ergodic-and-regular-chains|에르고딕 연쇄]]이고, 방금 인용한 마르코프 시프트 항목의 (2)에 의해 시프트는 에르고딕입니다. 같은 항목의 (1)에 의해 $k \ge 1$일 때 $[1]$과 $[1]$의 상관은 $k$가 짝수이면 $\tfrac{1}{2}$, 홀수이면 $0$이므로 $\tfrac{1}{4}$과의 차의 절댓값이 늘 $\tfrac{1}{4}$이고, 약한 섞임이 아닙니다. 섞임이면 약한 섞임이고 약한 섞임이면 에르고딕이므로, 한 줄에서 ×의 오른쪽에 ○가 올 수 없습니다. 약한 섞임이지만 섞임이 아닌 예는 이 표에 없습니다.
:::

## 확인 질문

:::check[짧은 구간 하나만 보고 회전이 약한 섞임이 아님을 보일 수 있는가?]
그렇습니다. $A' = B_1 = [0, \tfrac{1}{8})$, $B_2 = [\tfrac{1}{2}, \tfrac{5}{8})$이라 합시다. $R_\alpha$가 약한 섞임이면 [[weakly-mixing-map|약한 섞임 보측변환]]의 (3)의 (ii)에 의해 $A'$의 점 $x$, $y$로서 $R_\alpha^k(x) \in B_1$, $R_\alpha^k(y) \in B_2$인 것이 있는 자연수 $k$가 있습니다. 이때 $d = R_\alpha^k(y) - R_\alpha^k(x)$는 $\tfrac{3}{8} < d < \tfrac{5}{8}$입니다. 그런데 $d$와 $y - x$의 차는 정수이고 $-\tfrac{1}{8} < y - x < \tfrac{1}{8}$이므로 $d$에서 가장 가까운 정수까지의 거리는 $\tfrac{1}{8}$보다 작아야 합니다. 이것은 어긋납니다. 이 증명은 $\alpha$가 유리수인지 무리수인지 묻지 않고 적분도 쓰지 않습니다. 짧은 구간은 돌아도 짧은 채로 있어서 멀리 떨어진 두 곳에 동시에 닿을 수 없습니다.
:::

:::check[$\alpha = \tfrac{1}{4}$이면 $s_k$의 평균은 $\tfrac{1}{4}$로 가는가? 그러면 $R_\alpha$는 에르고딕인가?]
앞의 답은 그렇다, 뒤의 답은 아니다입니다. $k = 0, 1, 2, 3$에서 $s_k$는 $\tfrac{1}{2}$, $\tfrac{1}{4}$, $0$, $\tfrac{1}{4}$을 되풀이하므로 평균은 $\tfrac{1}{4} = \lambda(A)^2$으로 갑니다. 그러나 유리수만큼의 회전은 에르고딕이 아닙니다. $A = [0, \tfrac{1}{2})$ 한 집합의 상관으로는 이것이 드러나지 않을 뿐입니다. (2)의 극한은 $\tfrac{1}{4}\bigl(\tfrac{1}{4} + 0 + \tfrac{1}{4} + 0\bigr) = \tfrac{1}{8}$이어서, 같은 집합 하나로도 약한 섞임이 아니라는 것은 드러납니다.
:::
