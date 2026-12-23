---
title: 엔트로피를 정하는 성질
title_en: Khinchin's Characterization of Entropy
aliases: [힌친의 정리, 섀넌–힌친의 공리, 엔트로피의 특성화, Shannon–Khinchin axioms, axiomatic characterization of entropy, uniqueness of entropy]
kind: theorem
field: information-theory
msc: ["94A17", "39B22"]
level: undergrad
summary: 유한 확률분포마다 실수를 정하는 방법이 연속이고, 순서와 확률 0 인 점에 상관없고, 균등 분포에서 가장 크고, 묶음 등식을 만족하면, 그것은 엔트로피에 0 이상인 상수를 곱한 것이다. 거꾸로 엔트로피의 0 이상인 상수배는 이 성질을 모두 갖는다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, cartesian-product, mathematical-induction, division-theorem, floor-function, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, natural-logarithm, laws-of-logarithm, metric-space-examples, euclidean-metric-on-rn, continuity-in-metric-spaces, continuity-of-maps-into-rn, sum-over-a-finite-set, matrix-game, uniform-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, grouping-property-of-entropy]
proof: full
sources:
  - ref: korbel-foundations-of-entropy-in-complex-systems
    loc: "Shannon-Khinchin axioms 절의 SK1–SK4S, 식 (125)–(131) (p.19), 그 뒤의 레니 엔트로피 식 (135) (p.19)"
    checked: original
    note: "출처는 연속, 균등 분포에서의 최대, 확률 0 인 결과 더하기, 두 확률변수의 연쇄 법칙을 힌친의 책의 공리로 적고, 이 넷이 양의 상수배를 빼고 엔트로피를 정한다고 진술한다. 증명은 적지 않는다. 이 항목은 자리 바꾸기에 대한 불변 (나)를 따로 적고, 상수가 0 인 경우도 허락한다. 반례 '확률의 제곱의 합으로 만든 양'은 (135)에서 q = 2 로 둔 것이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절의 섀넌의 조건 1–5 (p.13–14), 각주 47 (p.13), Exercise 1.2 (p.14), 각주 49 (p.14)"
    checked: original
    note: "출처의 조건 2 는 균등 분포에서의 값이 원소의 개수에 따라 줄지 않는다는 것이고, 조건 5 는 (1/2, 1/2)에서의 값을 1 로 맞춘다. 이 항목은 조건 2 대신 (라)를 두고 값을 맞추지 않는다. 출처는 조건 1–5 가 엔트로피를 정한다는 것을 연습문제로 내며, 각주 49 에서 다른 조건 묶음과 문헌을 든다. 반례 '확률의 제곱의 합으로 만든 양'은 출처의 식 (1.37) (p.14)에서 t = 2 로 둔 것에 ln 2 를 곱한 것이다. 출처도 (1.37)의 양이 독립인 두 분포의 곱을 합으로 바꾸고, 이 성질이 조건 4 보다 약하다고 적는다."
  - ref: baez-fritz-leinster-characterization-of-entropy
    loc: "4절 Theorem 5 (p.7), Theorem 6 (p.7–8)과 그 뒤의 설명 (p.8)"
    checked: original
    note: "Theorem 5 와 6 은 값이 0 이상이라는 것과 전단사에 대한 불변, 연속, 묶음 등식을 가정한다. 묶음 등식은 Theorem 5 에서는 한 점을 둘로 나누는 꼴이고, Theorem 6 에서는 이 항목의 (마)와 같은 꼴인데 한 점 집합에서의 값이 0 이라는 조건이 따로 붙는다. 출처는 균등 분포에서의 값이 곱을 합으로 바꾼다는 것, 그 값이 로그의 상수배라는 것, 유리수 확률에서 정하고 연속으로 넓힌다는 것을 차례로 설명하고, 로그의 상수배가 된다는 단계는 증명 없이 적는다. 이 항목의 증명은 같은 차례를 따르며, 그 단계를 (라)에서 얻는 단조성과 2 의 거듭제곱 사이에 끼우는 어림으로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 것으로 $\operatorname{PM}(\{1, \dots, n\})$과 같은 집합이고, 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\operatorname{Mix}_n$에는 $\mathbb{R}^n$의 [[euclidean-metric-on-rn|유클리드 거리]]의 부분공간 거리를 준다. $\operatorname{Mix}_n$의 원소 $w$의 $l$번째 값을 $w_l$이나 $(w)_l$로 쓴다. $\ln$은 [[natural-logarithm|자연로그]]이다.

**쓰는 기호.** 자연수 $n$에 대하여 모든 값이 $1/n$인 $\operatorname{Mix}_n$의 원소를 $\mathbf{u}_n$으로 쓴다. $p \in \operatorname{Mix}_n$이고 $q_1, \dots, q_n \in \operatorname{Mix}_m$일 때, $1 \le i \le n$, $1 \le j \le m$인 정수 $i$, $j$마다 $(i-1)m + j$번째 값이
$$
p_i\,(q_i)_j
$$
인 길이 $nm$인 열을 $p[q_1, \dots, q_n]$으로 쓴다. $1$부터 $nm$까지의 정수는 이런 꼴로 꼭 한 번씩 적히고, $p[q_1, \dots, q_n]$은 $\operatorname{Mix}_{nm}$의 원소이다(아래 증명 첫머리).

**조건.** 자연수 $n$마다 함수 $\Phi_n : \operatorname{Mix}_n \to \mathbb{R}$가 주어졌을 때, 다음 다섯 조건을 생각한다. $n$, $m$은 모든 자연수에 걸친다.

- (가) (연속) $\Phi_n$은 연속이다.
- (나) (자리 바꾸기) $p \in \operatorname{Mix}_n$이고 $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면 $\Phi_n(p \circ \sigma) = \Phi_n(p)$이다.
- (다) ($0$ 덧붙이기) $p \in \operatorname{Mix}_n$이면 $\Phi_{n+1}(p_1, \dots, p_n, 0) = \Phi_n(p)$이다.
- (라) (균등 분포에서 최대) $p \in \operatorname{Mix}_n$이면 $\Phi_n(p) \le \Phi_n(\mathbf{u}_n)$이다.
- (마) (묶음 등식) $p \in \operatorname{Mix}_n$이고 $q_1, \dots, q_n \in \operatorname{Mix}_m$이면
  $$
  \begin{aligned}
  &\Phi_{nm}\bigl(p[q_1, \dots, q_n]\bigr) \\
  &\quad = \Phi_n(p) + \sum_{i=1}^{n} p_i\,\Phi_m(q_i)
  \end{aligned}
  $$
  이다.

다음이 성립한다.

1. (엔트로피는 조건을 만족한다) $c \ge 0$이 실수이고 모든 $n$과 $p \in \operatorname{Mix}_n$에서 $\Phi_n(p) = c\operatorname{H}(p)$이면 (가)–(마)가 성립한다.
2. (조건은 엔트로피를 정한다) (가)–(마)가 성립하면
   $$
   c = \frac{\Phi_2(1/2, 1/2)}{\ln 2}
   $$
   은 $0$ 이상이고, 모든 자연수 $n$과 $p \in \operatorname{Mix}_n$에서 $\Phi_n(p) = c\operatorname{H}(p)$이다. 이런 실수 $c$는 하나뿐이다.
3. (값을 하나 맞추기) (가)–(마)가 성립하고 $\Phi_2(1/2, 1/2) = \ln 2$이면, 모든 $n$과 $p \in \operatorname{Mix}_n$에서 $\Phi_n(p) = \operatorname{H}(p)$이다.
:::

:::english
$\operatorname{Mix}_n$ is as in the entry on matrix games and equals $\operatorname{PM}(\{1, \dots, n\})$; the entropy $\operatorname{H}(p)$ is as in the entry on the entropy of a finite probability distribution. $\operatorname{Mix}_n$ carries the subspace metric of the Euclidean metric of $\mathbb{R}^n$. The $l$-th value of an element $w$ of $\operatorname{Mix}_n$ is written $w_l$ or $(w)_l$. $\ln$ is the natural logarithm.

**Notation.** For a natural number $n$ let $\mathbf{u}_n$ be the element of $\operatorname{Mix}_n$ all of whose values are $1/n$. For $p \in \operatorname{Mix}_n$ and $q_1, \dots, q_n \in \operatorname{Mix}_m$, let $p[q_1, \dots, q_n]$ be the sequence of length $nm$ whose value at position $(i-1)m + j$ is
$$
p_i\,(q_i)_j
$$
for integers $1 \le i \le n$, $1 \le j \le m$. Each integer from $1$ to $nm$ is written in this form exactly once, and $p[q_1, \dots, q_n]$ is an element of $\operatorname{Mix}_{nm}$ (see the beginning of the proof).

**Conditions.** Given a function $\Phi_n : \operatorname{Mix}_n \to \mathbb{R}$ for each natural number $n$, consider the following five conditions, where $n$ and $m$ range over all natural numbers.

- (가) (Continuity) $\Phi_n$ is continuous.
- (나) (Permuting positions) If $p \in \operatorname{Mix}_n$ and $\sigma : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection, then $\Phi_n(p \circ \sigma) = \Phi_n(p)$.
- (다) (Appending $0$) If $p \in \operatorname{Mix}_n$, then $\Phi_{n+1}(p_1, \dots, p_n, 0) = \Phi_n(p)$.
- (라) (Maximal at the uniform distribution) If $p \in \operatorname{Mix}_n$, then $\Phi_n(p) \le \Phi_n(\mathbf{u}_n)$.
- (마) (Grouping identity) If $p \in \operatorname{Mix}_n$ and $q_1, \dots, q_n \in \operatorname{Mix}_m$, then
  $$
  \begin{aligned}
  &\Phi_{nm}\bigl(p[q_1, \dots, q_n]\bigr) \\
  &\quad = \Phi_n(p) + \sum_{i=1}^{n} p_i\,\Phi_m(q_i).
  \end{aligned}
  $$

The following hold.

1. (Entropy satisfies the conditions) If $c \ge 0$ is a real number and $\Phi_n(p) = c\operatorname{H}(p)$ for all $n$ and $p \in \operatorname{Mix}_n$, then (가)–(마) hold.
2. (The conditions determine entropy) If (가)–(마) hold, then
   $$
   c = \frac{\Phi_2(1/2, 1/2)}{\ln 2}
   $$
   is nonnegative and $\Phi_n(p) = c\operatorname{H}(p)$ for all natural numbers $n$ and $p \in \operatorname{Mix}_n$. There is only one such real number $c$.
3. (Fixing one value) If (가)–(마) hold and $\Phi_2(1/2, 1/2) = \ln 2$, then $\Phi_n(p) = \operatorname{H}(p)$ for all $n$ and $p \in \operatorname{Mix}_n$.
:::

## 직관

엔트로피의 식에는 왜 로그가 들어 있을까요? 이 정리는 따로 넣지 않아도 저절로 나온다고 답합니다. 다섯 조건에는 로그가 없습니다.

로그가 나오는 곳은 (마)입니다. 결과가 $nm$개인 균등 분포는, $n$개의 묶음 가운데 하나를 고르게 고르고 그 안의 $m$개 가운데 하나를 고르게 고르는 것과 같습니다. 그래서 균등 분포에서의 값은 개수의 곱을 합으로 바꿉니다. (다)와 (라)는 개수가 늘 때 이 값이 줄지 않는다고 말하고, 곱을 합으로 바꾸면서 줄지 않는 것은 로그의 $0$ 이상인 상수배뿐입니다.

균등 분포가 아닌 분포는 균등 분포를 묶은 것으로 봅니다. 확률이 $1/2$, $3/10$, $1/5$이면 똑같이 그럴듯한 $10$개를 $5$개, $3$개, $2$개로 묶은 것입니다. 확률이 유리수인 분포는 모두 이렇게 되고, 나머지 분포는 연속으로 따라옵니다.

## 증명

:::idea
$f(n) = \Phi_n(\mathbf{u}_n)$으로 둔다. (마)에서 $f(nm) = f(n) + f(m)$을, (다)와 (라)에서 $f(n) \le f(n+1)$을 얻고, $n^j$을 $2$의 거듭제곱 사이에 끼워 $f(n) = c\ln n$을 보인다. 그다음 확률이 $k_i/N$인 분포를 균등 분포 $\mathbf{u}_N$을 묶은 것으로 보아 $\Phi_n$의 값을 구하고, (가)로 나머지 분포에 넓힌다.
:::

:::hint
균등 분포를 균등 분포로 나눈 것은 무엇인가요? 또 $\mathbf{u}_n$의 끝에 $0$을 덧붙인 것과 $\mathbf{u}_{n+1}$ 가운데 어느 쪽에서 $\Phi_{n+1}$의 값이 더 클 수 있나요?
:::

:::hint
$2^k \le n^j < 2^{k+1}$이면 $f$의 값과 $\ln$의 값이 각각 어디에 놓이나요? $j$를 키우면 두 어림이 얼마나 가까워지나요?
:::

:::hint
$p_i = k_i/N$일 때 $q_i$를 처음 $k_i$자리가 $1/k_i$이고 나머지가 $0$인 분포로 잡아 보세요.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (1)"처럼, [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (2)"처럼 쓴다. $\{1, \dots, n\}$ 위의 합과 $\sum_{i=1}^{n}$이 같다는 것은 합의 (2)이다.

**자리의 번호.** $T = \{1, \dots, n\} \times \{1, \dots, m\}$으로 두고 $\theta(i, j) = (i-1)m + j$라 하자. $(i, j) \in T$이면 $1 \le \theta(i, j) \le (n-1)m + m = nm$이다. $l$이 $1 \le l \le nm$인 정수이면 $l - 1 = (i-1)m + (j-1)$, $0 \le j - 1 < m$인 정수 $i$, $j$가 [[division-theorem|나눗셈 정리]]에 의해 꼭 한 쌍 있다. $(i-1)m > l - 1 - m \ge -m$이므로 $i \ge 1$이고, $(i-1)m \le l - 1 < nm$이므로 $i \le n$이다. 따라서 $\theta : T \to \{1, \dots, nm\}$은 전단사이다.

$w = p[q_1, \dots, q_n]$이라 하면 $w \circ \theta$의 $(i, j)$에서의 값은 $p_i\,(q_i)_j$이다. [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (5)를 $B = \{1, \dots, n\}$, $C = \{1, \dots, m\}$, $\mu = p$, $r_i = q_i$에 쓰면 $w \circ \theta \in \operatorname{PM}(T)$이고
$$
\begin{aligned}
&\operatorname{H}(w \circ \theta) \\
&\quad = \operatorname{H}(p) + \sum_{i=1}^{n} p_i \operatorname{H}(q_i) \qquad (*)
\end{aligned}
$$
이다. 합의 (3)에 의해 $w$의 값의 합도 $1$이고 값은 $0$ 이상이므로 $w \in \operatorname{Mix}_{nm}$이다.

**(1)의 증명.** (가)는 엔트로피의 (6)과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)(상수함수와의 곱)이다. (나)는 엔트로피의 (2)이고 (다)는 엔트로피의 (1)의 (ii)이다. 범위의 (2)에 의해 $\operatorname{H}(p) \le \ln n = \operatorname{H}(\mathbf{u}_n)$이고 $c \ge 0$이므로 (라)가 성립한다. $\theta$가 전단사이므로 엔트로피의 (2)에 의해 $\operatorname{H}(w) = \operatorname{H}(w \circ \theta)$이고, $(*)$에 $c$를 곱하면 (마)이다.

이제 (가)–(마)가 성립한다고 하고 (2)를 보이자. 자연수 $n$에 대하여 $f(n) = \Phi_n(\mathbf{u}_n)$으로 둔다.

**$0$을 여러 번 덧붙이기.** $k$, $M$이 자연수이고 $k \le M$일 때, 처음 $k$개의 값이 $1/k$이고 나머지 $M - k$개의 값이 $0$인 $\operatorname{Mix}_M$의 원소를 $\mathbf{u}_{k,M}$으로 쓰자. 그러면
$$
\Phi_M(\mathbf{u}_{k,M}) = f(k) \qquad (**)
$$
이다. $M = k$이면 $\mathbf{u}_{k,k} = \mathbf{u}_k$이므로 정의이다. $M$에서 성립하면, $\mathbf{u}_{k,M+1}$은 $\mathbf{u}_{k,M}$의 끝에 $0$을 덧붙인 것이므로 (다)에 의해 $M + 1$에서도 성립한다. [[mathematical-induction|귀납법]]에 의해 $k$ 이상인 모든 $M$에서 성립한다.

**$f$의 성질.** 다음 셋이 성립한다. $n$, $m$은 자연수이다.

- (A) $f(nm) = f(n) + f(m)$이고 $f(1) = 0$이다. 모든 $q_i$가 $\mathbf{u}_m$이면 $\mathbf{u}_n[\mathbf{u}_m, \dots, \mathbf{u}_m]$의 값은 모두 $\frac{1}{n} \cdot \frac{1}{m} = \frac{1}{nm}$이므로 이것은 $\mathbf{u}_{nm}$이다. (마)에 의해 $f(nm) = f(n) + \sum_{i=1}^{n} \frac{1}{n} f(m) = f(n) + f(m)$이다. $n = m = 1$로 두면 $f(1) = 0$이다.
- (B) $f(n) \le f(n+1)$이다. 따라서 $n \le m$이면 $f(n) \le f(m)$이고, 특히 $0 = f(1) \le f(n)$이다. $(**)$와 (라)에 의해 $f(n) = \Phi_{n+1}(\mathbf{u}_{n,n+1}) \le \Phi_{n+1}(\mathbf{u}_{n+1}) = f(n+1)$이고, 뒤의 말은 $m$에 대한 귀납이다.
- (C) $j$가 $0$ 이상인 정수이면 $f(n^j) = j f(n)$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (7)에 의해 $n^j$은 자연수이다. $j = 0$이면 $f(1) = 0$이고, $j$에서 성립하면 (A)에 의해 $f(n^{j+1}) = f(n^j) + f(n) = (j+1)f(n)$이다.

**$f(n) = c\ln n$.** $c = f(2)/\ln 2$로 두자. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln 2 > 0$이고 (B)에 의해 $f(2) \ge 0$이므로 $c \ge 0$이다. $n$과 $j$를 자연수라 하고
$$
k = \left\lfloor \frac{j \ln n}{\ln 2} \right\rfloor
$$
로 두자. $\ln n \ge 0$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $k \ge 0$이고
$$
k \ln 2 \le j \ln n < (k+1)\ln 2
$$
이다. [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 이것은 $\ln(2^k) \le \ln(n^j) < \ln(2^{k+1})$이고, 자연로그의 (3)에 의해 $2^k \le n^j < 2^{k+1}$이다. (B)와 (C)에 의해
$$
k f(2) \le j f(n) \le (k+1) f(2)
$$
이다. 한편 $k \ln 2 \le j \ln n \le (k+1)\ln 2$에 $c \ge 0$을 곱하고 $c \ln 2 = f(2)$를 쓰면
$$
k f(2) \le c\,j \ln n \le (k+1) f(2)
$$
이다. $j f(n)$과 $c\,j\ln n$이 길이 $f(2)$인 같은 닫힌 구간에 있으므로 $|j f(n) - c\,j \ln n| \le f(2)$이고, $j$로 나누면
$$
|f(n) - c \ln n| \le \frac{f(2)}{j}
$$
이다. 왼쪽은 $j$와 상관없고 이 부등식은 모든 자연수 $j$에서 성립한다. $\lambda > 0$이 실수이면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $f(2)/\lambda < j$인 자연수 $j$가 있으므로 왼쪽은 $\lambda$ 이하이다. 따라서 [[order-properties-of-reals|실수의 순서의 성질]]의 (9)에 의해 왼쪽은 $0$이고, 모든 자연수 $n$에서 $f(n) = c\ln n$이다.

**확률이 유리수인 경우.** $n$, $N$이 자연수이고 $k_1, \dots, k_n$이 $k_1 + \cdots + k_n = N$인 $0$ 이상의 정수이며 $p_i = k_i/N$이라 하자. $p \in \operatorname{Mix}_n$이고 $0 \le k_i \le N$이다. $k_i > 0$이면 $q_i = \mathbf{u}_{k_i,N}$, $k_i = 0$이면 $q_i = \mathbf{u}_{1,N}$으로 두고 $w = p[q_1, \dots, q_n] \in \operatorname{Mix}_{nN}$이라 하자.

$w$의 값은 $0$이거나 $1/N$이다. 실제로 $k_i > 0$이면 $p_i\,(q_i)_j$는 $j \le k_i$일 때 $\frac{k_i}{N} \cdot \frac{1}{k_i} = \frac{1}{N}$이고 $j > k_i$일 때 $0$이며, $k_i = 0$이면 $p_i = 0$이므로 모두 $0$이다. $L = \{l : w_l = 1/N\}$으로 두면 합의 (5)의 (iii)과 (4)의 (iv)에 의해 $1 = |L| \cdot \frac{1}{N}$이므로 $|L| = N$이다. $\{1, \dots, nN\}$에서 $L$을 뺀 집합과 $\{N+1, \dots, nN\}$은 합의 (5)의 (i)에 의해 둘 다 원소가 $nN - N$개이다. [[finite-set|유한집합]]의 (F5)에 의해 전단사 $\{1, \dots, N\} \to L$과 $\{N+1, \dots, nN\} \to \{1, \dots, nN\} - L$이 있고, 둘을 이으면 전단사 $\sigma : \{1, \dots, nN\} \to \{1, \dots, nN\}$을 얻는다. $w \circ \sigma$는 처음 $N$개의 값이 $1/N$이고 나머지가 $0$이므로 $\mathbf{u}_{N,nN}$이다. (나)와 $(**)$에 의해
$$
\begin{aligned}
\Phi_{nN}(w) &= \Phi_{nN}(\mathbf{u}_{N,nN}) \\
&= f(N) = c\ln N
\end{aligned}
$$
이다. $J = \{i : k_i > 0\} = \operatorname{supp} p$로 두자. $(**)$에 의해 $i \in J$이면 $\Phi_N(q_i) = f(k_i) = c\ln k_i$이고, $i \notin J$이면 $p_i = 0$이다. 그러므로 (마)와 합의 (5)의 (iii)에 의해
$$
c\ln N = \Phi_n(p) + \sum_{i \in J} p_i\,c\ln k_i
$$
이다. 같은 (iii)에 의해 $\sum_{i \in J} p_i = 1$이고, $i \in J$이면 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln k_i - \ln N = \ln p_i$이다. 따라서 엔트로피의 (1)의 (iii)에 의해
$$
\begin{aligned}
\Phi_n(p) &= c\sum_{i \in J} p_i (\ln N - \ln k_i) \\
&= -c\sum_{i \in J} p_i \ln p_i \\
&= c\operatorname{H}(p)
\end{aligned}
$$
이다.

**일반의 경우.** $p \in \operatorname{Mix}_n$이고 $\lambda > 0$이 실수라 하자. (가)와 엔트로피의 (6)에 의해 $\Phi_n$과 $\operatorname{H}$는 $p$에서 연속이므로, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해(두 양수 가운데 작은 쪽을 잡아) 실수 $\delta > 0$이 있어, $p$와의 거리가 $\delta$보다 작은 모든 $u \in \operatorname{Mix}_n$에서
$$
\begin{aligned}
&|\Phi_n(u) - \Phi_n(p)| < \lambda, \\
&|\operatorname{H}(u) - \operatorname{H}(p)| < \lambda
\end{aligned}
$$
이다. 아르키메데스 성질의 (1)에 의해 $n^2/\delta < N$인 자연수 $N$을 잡는다. $2 \le i \le n$인 정수 $i$마다 $k_i = \lfloor N p_i \rfloor$로 두고
$$
k_1 = N - \sum_{i=2}^{n} k_i
$$
로 두자. $2 \le i \le n$이면 바닥 함수의 (1)에 의해 $k_i \ge 0$이고 $0 \le N p_i - k_i < 1$이다. $p_1 + \cdots + p_n = 1$이므로
$$
k_1 - N p_1 = \sum_{i=2}^{n} (N p_i - k_i)
$$
이고, 오른쪽은 $0$ 이상 $n - 1$ 이하이다($n = 1$이면 빈 합 $0$이다). 따라서 $k_1 \ge N p_1 \ge 0$이고, 모든 $i$에서 $|k_i - N p_i| < n$이다. 실제로 $i \ge 2$이면 $|k_i - Np_i| < 1 \le n$이고, $i = 1$이면 $|k_1 - Np_1| \le n - 1 < n$이다.

$k_1, \dots, k_n$은 합이 $N$인 $0$ 이상의 정수이므로 $u_i = k_i/N$인 $u \in \operatorname{Mix}_n$에 앞의 경우를 쓸 수 있고 $\Phi_n(u) = c\operatorname{H}(u)$이다. 모든 $i$에서 $|u_i - p_i| < n/N$이므로 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 (3)의 (iii)에 의해 $u$와 $p$의 거리는 $n^2/N$보다 작고, $n^2/N < \delta$이다. 그러므로 삼각부등식에 의해
$$
\begin{aligned}
&|\Phi_n(p) - c\operatorname{H}(p)| \\
&\quad \le |\Phi_n(p) - \Phi_n(u)| \\
&\qquad + c\,|\operatorname{H}(u) - \operatorname{H}(p)| \\
&\quad \le (1 + c)\lambda
\end{aligned}
$$
이다. 왼쪽은 $\lambda$와 상관없고, 임의의 실수 $\kappa > 0$에 대하여 $\lambda = \kappa/(1 + c)$로 두면 왼쪽은 $\kappa$ 이하이다. 실수의 순서의 성질의 (9)에 의해 $\Phi_n(p) = c\operatorname{H}(p)$이다.

**하나뿐이라는 것과 (3).** 실수 $c'$에 대하여 모든 $n$과 $p$에서 $\Phi_n(p) = c'\operatorname{H}(p)$이면, $p = \mathbf{u}_2$에서 범위의 (2)에 의해 $\Phi_2(\mathbf{u}_2) = c'\ln 2$이므로 $c' = c$이다. $\Phi_2(1/2, 1/2) = \ln 2$이면 $c = 1$이므로 (3)이 성립한다.
:::

## 예시와 반례

:::example[밑이 2인 로그로 잰 엔트로피]
$\Phi_n(p) = \operatorname{H}(p)/\ln 2$로 두면 (1)에 의해 다섯 조건이 모두 성립하고, $\Phi_2(1/2, 1/2) = 1$입니다. (2)에 의해 이것은 다섯 조건을 만족하면서 공평한 동전에서의 값이 $1$인 하나뿐인 방법입니다. 로그의 밑을 바꾸는 것은 상수 $c$를 바꾸는 것과 같습니다.
:::

:::example[열 개를 묶어 값을 구하기]
$p = (1/2, 3/10, 1/5)$는 $N = 10$, $(k_1, k_2, k_3) = (5, 3, 2)$인 경우입니다. 증명의 식은
$$
\begin{aligned}
\ln 10 = {}&\operatorname{H}(p) + \tfrac{1}{2}\ln 5 \\
&+ \tfrac{3}{10}\ln 3 + \tfrac{1}{5}\ln 2
\end{aligned}
$$
이고, 여기서 $\operatorname{H}(p) \approx 1.0297$을 얻습니다.
:::

:::counterexample[엔트로피에 음의 상수를 곱한 것]
$\Phi_n(p) = -\operatorname{H}(p)$로 두면 (가), (나), (다), (마)는 성립합니다. 네 조건 모두 상수를 곱해도 그대로이기 때문입니다. 그러나 $\Phi_2(1, 0) = 0$이고 $\Phi_2(1/2, 1/2) = -\ln 2$이므로 (라)는 성립하지 않습니다. (라)를 빼면 $c \ge 0$이라는 결론을 얻을 수 없습니다.
:::

:::counterexample[확률의 제곱의 합으로 만든 양]
$p \in \operatorname{Mix}_n$에서 $\Phi_n(p) = -\ln(p_1^2 + \cdots + p_n^2)$으로 둡시다. (가), (나), (다)는 식에서 바로 보입니다. (라)도 성립합니다. $(p_i - 1/n)^2$의 합이 $0$ 이상이므로 $p_1^2 + \cdots + p_n^2 \ge 1/n$이고, 등호가 $\mathbf{u}_n$에서 성립하기 때문입니다. 모든 $q_i$가 같으면 (마)의 등식도 성립합니다. 그러나 $p = (1/2, 1/2)$, $q_1 = (1, 0)$, $q_2 = (1/2, 1/2)$이면
$$
\begin{aligned}
&\Phi_4(1/2, 0, 1/4, 1/4) \\
&\quad = \ln\tfrac{8}{3} \approx 0.9808, \\
&\Phi_2(p) + \tfrac{1}{2}\Phi_2(q_1) + \tfrac{1}{2}\Phi_2(q_2) \\
&\quad = \tfrac{3}{2}\ln 2 \approx 1.0397
\end{aligned}
$$
이어서 (마)는 성립하지 않습니다. 이 양은 엔트로피의 상수배가 아닙니다.
:::

## 확인 질문

:::check[$\Phi_2(1/2, 1/2) = 0$이면 어떻게 되는가?]
$c = 0$이므로 모든 $n$과 $p$에서 $\Phi_n(p) = 0$입니다. 공평한 동전에서의 값 하나가 나머지 값을 모두 정합니다.
:::

:::check[조건 (가)는 증명의 어디에서 쓰이는가?]
마지막 단계에서만 쓰입니다. 확률이 모두 유리수인 분포에서 $\Phi_n(p) = c\operatorname{H}(p)$라는 것은 (나)–(마)만으로 나옵니다. (가)는 그 등식을 무리수인 확률이 있는 분포로 옮깁니다.
:::
