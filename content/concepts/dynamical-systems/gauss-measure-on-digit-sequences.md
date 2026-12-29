---
title: 숫자 열 위의 가우스 확률
title_en: The Gauss Measure on Digit Sequences
aliases: [가우스 확률, 가우스 측도, 가우스–쿠즈민 측도, 연분수의 기본 구간, 낱말의 구간, 길이 확률, Gauss measure, Gauss–Kuzmin measure, fundamental interval of a continued fraction, continued fraction cylinder]
kind: theorem
field: dynamical-systems
msc: ["37A05", "11K50", "11A55"]
level: undergrad
summary: "자연수의 유한한 낱말마다 연분수가 그 낱말로 시작하는 수들의 구간을 짝지어 두 끝과 길이를 식으로 적고, 구간의 길이와 가우스의 로그 식이 저마다 자연수의 무한 열 위의 확률을 정한다는 것을 증명한다. 첫 숫자를 지우는 이동 사상은 가우스 확률을 보존하고 길이는 보존하지 않는다. 두 확률은 서로 상수배로 눌리므로 영집합이 같다."
requires: [probability-on-infinite-sequences, measure-preserving-map, stationary-measure-on-sequences, null-sets-for-a-set-algebra, sum-of-nonnegative-terms-over-a-set, series-in-extended-nonnegative-reals, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, natural-logarithm, laws-of-logarithm, logarithm-power-series, limits-preserve-inequalities, mathematical-induction]
proof: full
sources:
  - ref: singh-zhang-hildebrand-gauss-kuzmin
    loc: "1절 식 (1.3)–(1.6) (p.3), p.4 와 Proposition 1.3 (p.5), 2.3절 식 (2.10), (2.11) 과 Lemma 2.4 의 (ii), (iii) (p.11–12), 2.4절 Lemma 2.5 와 식 (2.13)–(2.15) (p.13)"
    checked: original
    note: "출처는 연분수가 주어진 숫자들로 시작하는 [0, 1) 의 실수 전체가 구간이라고 적고 그 두 끝 (2.10)과 길이 (2.11), 가우스–쿠즈민 측도의 값 (2.13), (2.15)를 적는다. (2.15)가 g 를 정하는 식이다. (1)의 (iii), (iv)와 (2)의 (iii)이 이것에 해당한다. Lemma 2.4 의 (ii), (iii)은 글자 하나를 뒤와 앞에 붙인 낱말의 구간으로, (1)의 (v)의 뒷부분에 해당한다. 출처의 구간은 유리수인 끝 하나를 담고, 이 항목의 구간은 두 끝을 모두 뺀 것이다. 출처는 가우스–쿠즈민 측도를 적분으로 정하고, 이 항목은 낱말마다의 값에서 시작해 무한 열 위의 확률을 만든다. 예시 '첫 숫자의 확률'의 값은 출처의 (1.3)과 같다. 예시 '거꾸로 읽은 두 낱말'은 출처의 대칭성(Proposition 1.3, Lemma 2.5)의 한 경우이고, 반례 '숫자가 서로 독립이라는 추측'은 출처가 p.4–5 에서 낱말 (3, 1, 4)로 보인 것과 같은 발상이다."
  - ref: kocsard-ergodic-theory
    loc: "4.6절 The Gauss map, Theorem 4.3 (p.20–21)"
    checked: original
    note: "출처는 (0, 1) 위에서 밀도가 1/(1 + x) 에 비례하는 보렐 측도가 가우스 변환에서 보존된다는 것을 밀도의 변수 변환으로 증명한다. (3)의 (ii)가 숫자 열 위에서 이것에 해당하고, 증명은 낱말마다의 망원곱으로 한다. 이 망원곱과 (4)의 증명은 이 사이트에서 썼다."
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: "1.4절 p.5–6, Table 1 (p.7)"
    checked: original
    note: "연분수의 이어지는 숫자들이 독립이 아니라는 설명이 p.5–6 에 있고, Table 1 의 둘째 줄 log₂(10/9) = 0.152003… 이 반례 '숫자가 서로 독립이라는 추측'의 낱말 11 의 확률과 같은 값이다."
  - ref: sun-n-continued-fractions
    loc: "2절 The Invariant Measure, 식 (3) (p.3)과 p.4, 4절 Theorem 4.1 의 증명 (p.6)"
    checked: original
    note: "출처의 N = 1 인 경우이다. 식 (3)은 구간 (0, t) 의 측도가 보존된다는 조건을 첫 숫자마다의 구간에 걸친 합으로 적은 것으로 (3)의 (ii)에 해당하고, 보존된다는 확인은 독자에게 맡긴다. p.6 은 이 측도와 르베그 측도에서 측도가 0 인 집합이 같다고 적으며 (4)의 (iii)이 이것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
자연수의 무한 열의 공간 $\mathbb{N}^{\mathbb{N}}$, 낱말과 $\mathbb{N}^n$, $\mathbb{N}^*$, 빈 낱말, 이어 붙인 낱말 $uv$, $[W]_n$, 기둥집합 $[u]$, 집합대수 $\mathcal{C}_{\mathbb{N}}$, 일관된 함수는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것을 $S = \mathbb{N}$에 쓴 것이다. 이동 사상 $\operatorname{shift}$, 정상인 일관된 함수, 일관된 함수가 정하는 확률은 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이고, 영 덮개열과 영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. 보측변환은 [[measure-preserving-map|보측변환]]의 것이다. 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

**낱말의 구간.** $u = u_1 u_2 \cdots u_n$이 자연수를 글자로 하는 길이 $n \ge 0$인 낱말이라 하자. 유한 단순 연분수 $0, u_1, \dots, u_n$의 [[continued-fraction-convergents|수렴분수의 분자와 분모]] $p_k$, $q_k$를 $p_k(u)$, $q_k(u)$로 쓴다($-1 \le k \le n$). 빈 낱말에서는 $p_{-1} = 1$, $p_0 = 0$, $q_{-1} = 0$, $q_0 = 1$이다. $0 \le t \le 1$인 실수 $t$에 대하여
$$
h_u(t) = \frac{p_n(u) + p_{n-1}(u)\,t}{q_n(u) + q_{n-1}(u)\,t}
$$
로 정한다. $q_n(u) \ge 1$이고 $q_{n-1}(u) \ge 0$이므로 분모는 $1$ 이상이다. $h_u(0)$과 $h_u(1)$ 가운데 작은 것을 $\alpha_u$, 큰 것을 $\beta_u$라 하고(아래 (1)의 (ii)에 의해 둘은 다르다), 열린구간
$$
J_u = (\alpha_u, \beta_u)
$$
를 $u$의 **구간**이라 한다. 그 길이를 $L(u) = \beta_u - \alpha_u$로 쓰고
$$
g(u) = \frac{1}{\ln 2}\,\ln \frac{1 + \beta_u}{1 + \alpha_u}
$$
로 둔다. 빈 낱말의 구간은 $(0, 1)$이고, 빈 낱말에서 $L$과 $g$의 값은 $1$이다.

다음이 성립한다.

1. (낱말의 구간) $u$, $v$는 낱말이고 $u$의 길이는 $n$이며 $q = q_n(u)$, $q' = q_{n-1}(u)$이다.
   - (i) $h_u$의 값은 모두 $0$ 이상 $1$ 이하이고 $h_{uv} = h_u \circ h_v$이다. 빈 낱말에서 $h_u(t) = t$이고, 한 글자 $a$로 된 낱말에서 $h_a(t) = \dfrac{1}{a + t}$이다.
   - (ii) $0 \le s \le 1$, $0 \le t \le 1$이면
     $$
     \begin{aligned}
     &h_u(t) - h_u(s) \\
     &\quad = \frac{(-1)^n (t - s)}{(q + q's)(q + q't)}
     \end{aligned}
     $$
     이다. 따라서 $h_u$는 $n$이 짝수이면 순증가하고 홀수이면 순감소하며, $0 < t < 1$이면 $h_u(t) \in J_u$이다.
   - (iii) (두 끝) $J_u$의 두 끝은 $h_u(0) = \dfrac{p_n(u)}{q}$와 $h_u(1) = \dfrac{p_n(u) + p_{n-1}(u)}{q + q'}$이다. $n$이 짝수이면 앞의 것이 $\alpha_u$이고 홀수이면 앞의 것이 $\beta_u$이다. $0 \le \alpha_u < \beta_u \le 1$이다.
   - (iv) (길이) $L(u) = \dfrac{1}{q(q + q')}$이고 $\dfrac{1}{2q^2} \le L(u) \le \dfrac{1}{q^2}$이다. $n \ge 1$이면 $L(u) \le \dfrac{1}{n^2}$이다.
   - (v) (이어 붙인 낱말) $J_{uv}$의 두 끝은 $h_u(\alpha_v)$와 $h_u(\beta_v)$이고 $J_{uv} \subseteq J_u$이며
     $$
     \begin{aligned}
     &L(uv) \\
     &\quad = \frac{L(v)}{(q + q'\alpha_v)(q + q'\beta_v)}
     \end{aligned}
     $$
     이다. 특히 글자 $a$를 앞에 붙이면 $\alpha_{au} = \dfrac{1}{a + \beta_u}$, $\beta_{au} = \dfrac{1}{a + \alpha_u}$이고, 뒤에 붙이면 $J_{ua}$의 두 끝은 $h_u\bigl(\tfrac{1}{a + 1}\bigr)$과 $h_u\bigl(\tfrac{1}{a}\bigr)$이다.
2. (두 확률)
   - (i) $L$과 $g$는 일관된 함수이고 값이 모두 양수이다.
   - (ii) 따라서 모든 낱말 $u$에서 $\lambda_{\mathbb{N}}([u]) = L(u)$인 $\mathcal{C}_{\mathbb{N}}$ 위의 확률 $\lambda_{\mathbb{N}}$과, 모든 낱말 $u$에서 $\gamma([u]) = g(u)$인 $\mathcal{C}_{\mathbb{N}}$ 위의 확률 $\gamma$가 하나씩 정해진다. $\lambda_{\mathbb{N}}$을 숫자 열 위의 **길이 확률**, $\gamma$를 숫자 열 위의 **가우스 확률**(Gauss measure)이라 한다.
   - (iii) (한 글자) 모든 자연수 $k$에서 $\lambda_{\mathbb{N}}([k]) = \dfrac{1}{k(k+1)}$이고
     $$
     \begin{aligned}
     &\gamma([k]) \\
     &\  = \frac{1}{\ln 2}\,\ln\Bigl(1 + \frac{1}{k(k+2)}\Bigr)
     \end{aligned}
     $$
     이다.
3. (이동 사상)
   - (i) 모든 낱말 $u$와 자연수 $N$에서
     $$
     \begin{aligned}
     &\sum_{a=1}^{N} g(au) \\
     &\quad = g(u) \\
     &\qquad - \frac{1}{\ln 2}\,\ln \frac{N + 1 + \beta_u}{N + 1 + \alpha_u}
     \end{aligned}
     $$
     이다.
   - (ii) $g$는 정상이다. 곧 $\operatorname{shift}$는 $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$의 보측변환이다.
   - (iii) $L$은 정상이 아니다. $\lambda_{\mathbb{N}}([1]) = \tfrac{1}{2}$이지만 $\lambda_{\mathbb{N}}(\operatorname{shift}^{-1}([1])) = 2\ln 2 - 1 < \tfrac{1}{2}$이다.
4. (두 확률의 비교)
   - (i) $0 \le x \le y \le 1$이면 $\tfrac{1}{2}(y - x) \le \ln(1 + y) - \ln(1 + x) \le y - x$이다.
   - (ii) 모든 $A \in \mathcal{C}_{\mathbb{N}}$에서
     $$
     \begin{aligned}
     (\ln 2)\,\gamma(A) &\le \lambda_{\mathbb{N}}(A) \\
     &\le (2\ln 2)\,\gamma(A)
     \end{aligned}
     $$
     이다.
   - (iii) $E \subseteq \mathbb{N}^{\mathbb{N}}$이고 $(A_n)$이 $\mathcal{C}_{\mathbb{N}}$의 원소로 된 집합열이라 하자. $(A_n)$이 $E$의 $\gamma$-영 덮개열인 것은 정확히 $E$의 $\lambda_{\mathbb{N}}$-영 덮개열일 때이다. 따라서 $E$가 $\gamma$-영집합인 것은 정확히 $\lambda_{\mathbb{N}}$-영집합일 때이다.
:::

:::english
The space $\mathbb{N}^{\mathbb{N}}$ of infinite sequences of natural numbers, words, $\mathbb{N}^n$, $\mathbb{N}^*$, the empty word, the concatenation $uv$, $[W]_n$, the cylinder $[u]$, the algebra $\mathcal{C}_{\mathbb{N}}$ and consistent functions are those of probabilities on the space of infinite sequences, for $S = \mathbb{N}$. The map $\operatorname{shift}$, stationary consistent functions and the probability determined by a consistent function are those of stationary probabilities on sequences; null cover sequences and null sets are those of null sets for a set algebra probability space. Measure-preserving maps are measure-preserving maps, finite simple continued fractions are finite continued fractions, and $\ln$ is the natural logarithm.

**The interval of a word.** Let $u = u_1 u_2 \cdots u_n$ be a word of length $n \ge 0$ whose letters are natural numbers. Write $p_k(u)$, $q_k(u)$ ($-1 \le k \le n$) for the numerators and denominators $p_k$, $q_k$ of the convergents of the finite simple continued fraction $0, u_1, \dots, u_n$. For the empty word, $p_{-1} = 1$, $p_0 = 0$, $q_{-1} = 0$, $q_0 = 1$. For a real number $t$ with $0 \le t \le 1$ put
$$
h_u(t) = \frac{p_n(u) + p_{n-1}(u)\,t}{q_n(u) + q_{n-1}(u)\,t} .
$$
Since $q_n(u) \ge 1$ and $q_{n-1}(u) \ge 0$, the denominator is at least $1$. Let $\alpha_u$ be the smaller and $\beta_u$ the larger of $h_u(0)$ and $h_u(1)$ (they are different by (1)(ii) below), and call the open interval
$$
J_u = (\alpha_u, \beta_u)
$$
the **interval** of $u$. Write $L(u) = \beta_u - \alpha_u$ for its length and put
$$
g(u) = \frac{1}{\ln 2}\,\ln \frac{1 + \beta_u}{1 + \alpha_u} .
$$
The interval of the empty word is $(0, 1)$, and $L$ and $g$ take the value $1$ at the empty word.

The following hold.

1. (The interval of a word) Let $u$, $v$ be words, let $n$ be the length of $u$, and let $q = q_n(u)$, $q' = q_{n-1}(u)$.
   - (i) All values of $h_u$ lie between $0$ and $1$ inclusive, and $h_{uv} = h_u \circ h_v$. For the empty word $h_u(t) = t$, and for the word consisting of one letter $a$, $h_a(t) = \dfrac{1}{a + t}$.
   - (ii) If $0 \le s \le 1$ and $0 \le t \le 1$, then
     $$
     \begin{aligned}
     &h_u(t) - h_u(s) \\
     &\quad = \frac{(-1)^n (t - s)}{(q + q's)(q + q't)} .
     \end{aligned}
     $$
     Hence $h_u$ is strictly increasing if $n$ is even and strictly decreasing if $n$ is odd, and $h_u(t) \in J_u$ if $0 < t < 1$.
   - (iii) (Endpoints) The endpoints of $J_u$ are $h_u(0) = \dfrac{p_n(u)}{q}$ and $h_u(1) = \dfrac{p_n(u) + p_{n-1}(u)}{q + q'}$. The former is $\alpha_u$ if $n$ is even and $\beta_u$ if $n$ is odd. We have $0 \le \alpha_u < \beta_u \le 1$.
   - (iv) (Length) $L(u) = \dfrac{1}{q(q + q')}$ and $\dfrac{1}{2q^2} \le L(u) \le \dfrac{1}{q^2}$. If $n \ge 1$, then $L(u) \le \dfrac{1}{n^2}$.
   - (v) (Concatenation) The endpoints of $J_{uv}$ are $h_u(\alpha_v)$ and $h_u(\beta_v)$, $J_{uv} \subseteq J_u$, and
     $$
     \begin{aligned}
     &L(uv) \\
     &\quad = \frac{L(v)}{(q + q'\alpha_v)(q + q'\beta_v)} .
     \end{aligned}
     $$
     In particular, putting a letter $a$ in front gives $\alpha_{au} = \dfrac{1}{a + \beta_u}$ and $\beta_{au} = \dfrac{1}{a + \alpha_u}$, and putting it at the end gives the interval $J_{ua}$ with endpoints $h_u\bigl(\tfrac{1}{a + 1}\bigr)$ and $h_u\bigl(\tfrac{1}{a}\bigr)$.
2. (Two probabilities)
   - (i) $L$ and $g$ are consistent functions, and all their values are positive.
   - (ii) Hence there are exactly one probability $\lambda_{\mathbb{N}}$ on $\mathcal{C}_{\mathbb{N}}$ with $\lambda_{\mathbb{N}}([u]) = L(u)$ for all words $u$, and exactly one probability $\gamma$ on $\mathcal{C}_{\mathbb{N}}$ with $\gamma([u]) = g(u)$ for all words $u$. We call $\lambda_{\mathbb{N}}$ the **length probability** and $\gamma$ the **Gauss measure** on digit sequences.
   - (iii) (One letter) For every natural number $k$, $\lambda_{\mathbb{N}}([k]) = \dfrac{1}{k(k+1)}$ and
     $$
     \begin{aligned}
     &\gamma([k]) \\
     &\  = \frac{1}{\ln 2}\,\ln\Bigl(1 + \frac{1}{k(k+2)}\Bigr) .
     \end{aligned}
     $$
3. (The shift)
   - (i) For every word $u$ and natural number $N$,
     $$
     \begin{aligned}
     &\sum_{a=1}^{N} g(au) \\
     &\quad = g(u) \\
     &\qquad - \frac{1}{\ln 2}\,\ln \frac{N + 1 + \beta_u}{N + 1 + \alpha_u} .
     \end{aligned}
     $$
   - (ii) $g$ is stationary. That is, $\operatorname{shift}$ is a measure-preserving map of $(\mathbb{N}^{\mathbb{N}}, \mathcal{C}_{\mathbb{N}}, \gamma)$.
   - (iii) $L$ is not stationary. We have $\lambda_{\mathbb{N}}([1]) = \tfrac{1}{2}$, but $\lambda_{\mathbb{N}}(\operatorname{shift}^{-1}([1])) = 2\ln 2 - 1 < \tfrac{1}{2}$.
4. (Comparison of the two probabilities)
   - (i) If $0 \le x \le y \le 1$, then $\tfrac{1}{2}(y - x) \le \ln(1 + y) - \ln(1 + x) \le y - x$.
   - (ii) For every $A \in \mathcal{C}_{\mathbb{N}}$,
     $$
     \begin{aligned}
     (\ln 2)\,\gamma(A) &\le \lambda_{\mathbb{N}}(A) \\
     &\le (2\ln 2)\,\gamma(A) .
     \end{aligned}
     $$
   - (iii) Let $E \subseteq \mathbb{N}^{\mathbb{N}}$ and let $(A_n)$ be a sequence of elements of $\mathcal{C}_{\mathbb{N}}$. Then $(A_n)$ is a $\gamma$-null cover sequence of $E$ if and only if it is a $\lambda_{\mathbb{N}}$-null cover sequence of $E$. Hence $E$ is a $\gamma$-null set if and only if it is a $\lambda_{\mathbb{N}}$-null set.
:::

## 직관

$0$과 $1$ 사이의 수를 연분수 $[0; a_1, a_2, \dots]$로 적는 것은 구간을 되풀이해 쪼개는 일입니다. 첫 숫자 $a_1$은 수가 $\bigl(\tfrac{1}{2}, 1\bigr)$, $\bigl(\tfrac{1}{3}, \tfrac{1}{2}\bigr)$, $\bigl(\tfrac{1}{4}, \tfrac{1}{3}\bigr)$, $\dots$ 가운데 어디에 있는지를 말합니다. 둘째 숫자는 그 구간을 다시 무한히 많은 조각으로 쪼갭니다. 소수의 자릿수와 닮았지만 조각이 무한히 많고 크기가 고르지 않으며, 한 단계마다 조각을 늘어놓는 방향이 뒤집힙니다. (1)의 부호 $(-1)^n$이 이 뒤집힘입니다.

$h_u$는 이 쪼개기를 한 번에 적은 함수입니다. "앞의 숫자가 $u$이고 나머지가 나타내는 수가 $t$이면 전체는 $h_u(t)$"라는 뜻입니다. 그래서 낱말을 이어 붙이는 일이 함수의 합성이 되고, 이어 붙인 낱말의 구간의 길이도 곧바로 나옵니다.

길이는 조각에 확률을 주는 가장 자연스러운 방법입니다. 그런데 첫 숫자를 지우는 이동 사상은 길이를 보존하지 않습니다. 고르게 뽑은 수의 첫 숫자가 $1$일 확률은 $\tfrac{1}{2}$이지만 둘째 숫자가 $1$일 확률은 약 $0.386$입니다. 가우스 확률은 $0$에 가까운 쪽에 조금 더 무게를 줍니다. $x$에서의 밀도가 $\tfrac{1}{1 + x}$에 비례하는 확률이고, 이렇게 고쳐 달면 몇째 숫자를 보아도 $1$일 확률이 같습니다.

왜 하필 이 식인지는 (3)의 계산에서 드러납니다. 글자 $a$를 앞에 붙인 구간의 끝은 $\tfrac{1}{a + \beta_u}$와 $\tfrac{1}{a + \alpha_u}$이고, 여기에 $1$을 더하면 분자에 $a + 1$이 나타나 다음 $a$의 분모와 지워집니다. 밀도의 비는 많아야 두 배이므로 (4)처럼 가우스 확률과 길이는 상수배 안에서 같습니다. 이동 사상에 맞는 것은 가우스 확률이고 실수의 영집합에 맞는 것은 길이인데, (4) 덕분에 "거의 모든"이라는 말에서는 둘을 구별하지 않아도 됩니다.

## 증명

:::idea
구간을 함수 $h_u$로 적으면 낱말을 이어 붙이는 것이 합성이 된다. 뒤에 붙이는 글자에 대한 합(일관성)과 앞에 붙이는 글자에 대한 합(정상성)이 둘 다 망원합이다.
:::

:::hint
$h_{ua}(t) = h_u\bigl(\tfrac{1}{a + t}\bigr)$는 점화식 $p_{n+1} = a p_n + p_{n-1}$, $q_{n+1} = a q_n + q_{n-1}$을 넣은 것이다. (ii)의 분자는 행렬식 항등식으로 계산한다.
:::

:::hint
일관성은 $J_{u1}, J_{u2}, \dots$가 $h_u(1)$에서 $h_u(0)$ 쪽으로 차례로 맞닿아 놓인다는 것이다. $N$개까지 더하면 $h_u(0)$과 $h_u\bigl(\tfrac{1}{N+1}\bigr)$ 사이의 몫만 남는다.
:::

:::hint
(3)의 (i)에서는 $\dfrac{1 + \frac{1}{a + \alpha}}{1 + \frac{1}{a + \beta}} = \dfrac{a + 1 + \alpha}{a + \alpha} \cdot \dfrac{a + \beta}{a + 1 + \beta}$를 쓴다.
:::

:::proof
$u$의 길이를 $n$, $p = p_n(u)$, $p' = p_{n-1}(u)$, $q = q_n(u)$, $q' = q_{n-1}(u)$로 쓴다. 수렴분수와 점화식의 (5)와 [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]의 (5)의 (ii)에 의해 $q \ge 1$이고 $q' \le q$이다. $n = 0$이면 $q' = 0$이고 $n \ge 1$이면 $q' \ge 1$이다.

**(1)** (i) 빈 낱말에서는 $h_u(t) = \frac{0 + t}{1 + 0} = t$이다. 자연수 $a$에 대하여 낱말 $ua$를 보자. 수렴분수와 점화식의 (1)에 의해 $k \le n$이면 $p_k(ua) = p_k(u)$, $q_k(ua) = q_k(u)$이고, 점화식에 의해 $p_{n+1}(ua) = ap + p'$, $q_{n+1}(ua) = aq + q'$이다. 따라서
$$
\begin{aligned}
h_{ua}(t) &= \frac{(ap + p') + pt}{(aq + q') + qt} \\
&= \frac{p + p' \cdot \frac{1}{a + t}}{q + q' \cdot \frac{1}{a + t}}
\end{aligned}
$$
이다. $u$가 빈 낱말이면 $h_a(t) = \frac{1}{a + t}$이고, 이 값은 $0$보다 크고 $1$ 이하이다. 그러므로 위의 식은 모든 $u$에서 $h_{ua} = h_u \circ h_a$라는 뜻이다. 낱말의 길이에 대한 [[mathematical-induction|귀납법]]으로 $h_u$의 값은 모두 $0$ 이상 $1$ 이하이다. $v$의 길이에 대한 귀납법으로 $h_{uv} = h_u \circ h_v$이다. $v$가 빈 낱말이면 분명하고, $v$에서 성립하면
$$
\begin{aligned}
h_{u(va)} &= h_{uv} \circ h_a = h_u \circ h_v \circ h_a \\
&= h_u \circ h_{va}
\end{aligned}
$$
이기 때문이다.

(ii) 통분한 분자는
$$
\begin{aligned}
&(p + p't)(q + q's) \\
&\qquad - (p + p's)(q + q't) \\
&\quad = (t - s)(p'q - pq')
\end{aligned}
$$
이다. 수렴분수의 행렬식 항등식과 기약성의 (1)에 의해 $pq' - p'q = (-1)^{n+1}$이므로 $p'q - pq' = (-1)^n$이다. 분모는 양수이므로 $h_u$는 $n$이 짝수이면 순증가하고 홀수이면 순감소한다. 그래서 $0 < t < 1$이면 $h_u(t)$는 $h_u(0)$과 $h_u(1)$ 사이에 있다.

(iii) 정의와 (i), (ii)에서 나온다. (iv) (ii)에서 $s = 0$, $t = 1$로 두면 $L(u) = |h_u(1) - h_u(0)| = \frac{1}{q(q + q')}$이다. $0 \le q' \le q$이므로 $q^2 \le q(q + q') \le 2q^2$이다. $n \ge 1$이면 수렴분수의 행렬식 항등식과 기약성의 (5)의 (iii)에 의해 $q \ge n$이다.

(v) (i)에 의해 $h_{uv}(0) = h_u(h_v(0))$, $h_{uv}(1) = h_u(h_v(1))$이고, $h_v(0)$과 $h_v(1)$은 어떤 차례로 $\alpha_v$와 $\beta_v$이다. $0 \le \alpha_v < \beta_v \le 1$이고 $h_u$는 순증가하거나 순감소하므로 $h_u(\alpha_v)$와 $h_u(\beta_v)$는 $\alpha_u$ 이상 $\beta_u$ 이하이다. 따라서 $J_{uv} \subseteq J_u$이다. 길이는 (ii)에서 $s = \alpha_v$, $t = \beta_v$로 둔 것이다. 글자 $a$를 $u$의 앞에 붙이면 $J_{au}$의 두 끝은 $h_a(\alpha_u) = \frac{1}{a + \alpha_u}$과 $h_a(\beta_u) = \frac{1}{a + \beta_u}$이고 뒤의 것이 작다. $h_a(0) = \frac{1}{a}$, $h_a(1) = \frac{1}{a+1}$이므로 $J_{ua}$의 두 끝은 적은 대로이다.

**(4)의 (i)** $z = \frac{1 + y}{1 + x}$로 두면 $z > 0$이고, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln z = \ln(1 + y) - \ln(1 + x)$이다. 자연로그의 (6)에 의해 $1 - z^{-1} \le \ln z \le z - 1$이다. $z - 1 = \frac{y - x}{1 + x} \le y - x$이고 $1 - z^{-1} = \frac{y - x}{1 + y} \ge \frac{y - x}{2}$이다.

**(2)** (i) $0 \le t \le 1$에서 $F(t) = t$ 또는 $F(t) = \frac{\ln(1 + t)}{\ln 2}$로 둔다. 앞의 것이면 $F(\beta_w) - F(\alpha_w) = L(w)$이고, 뒤의 것이면 로그의 성질의 (2)에 의해 $F(\beta_w) - F(\alpha_w) = g(w)$이다. 이 수를 $D(w)$로 쓰자. 어느 쪽이나 $F$는 순증가하고 $F(0) = 0$, $F(1) = 1$이므로 $0 < D(w) \le 1$이고 빈 낱말에서는 $D = 1$이다. (4)의 (i)에 의해 $0 \le x \le y \le 1$이면 $F(y) - F(x) \le \frac{y - x}{\ln 2}$이다. 같은 (i)에 $x = 0$, $y = 1$을 넣으면 $0 < \ln 2 \le 1$이므로 $F(t) = t$일 때도 그렇다.

$w$의 길이가 $m$이면 (1)의 (iii)에 의해 $D(w) = (-1)^m \bigl(F(h_w(1)) - F(h_w(0))\bigr)$이다. $w = ua$이면 $h_{ua}(1) = h_u\bigl(\frac{1}{a+1}\bigr)$이고 $h_{ua}(0) = h_u\bigl(\frac{1}{a}\bigr)$이므로
$$
\begin{aligned}
D(ua) = (-1)^n \Bigl(&F\bigl(h_u(\tfrac{1}{a})\bigr) \\
&- F\bigl(h_u(\tfrac{1}{a+1})\bigr)\Bigr)
\end{aligned}
$$
이다. $a = 1, \dots, N$에 대하여 더하면 이웃한 항이 지워져
$$
\begin{aligned}
&\sum_{a=1}^{N} D(ua) \\
&= (-1)^n \Bigl(F(h_u(1)) - F\bigl(h_u(\tfrac{1}{N+1})\bigr)\Bigr) \\
&= D(u) - (-1)^n \Bigl(F\bigl(h_u(\tfrac{1}{N+1})\bigr) \\
&\qquad\qquad\qquad - F(h_u(0))\Bigr)
\end{aligned}
$$
이다. $F$는 순증가하므로 (1)의 (ii)에 의해 마지막에 뺀 수는 $0$ 이상이고, 분모가 $1$ 이상이므로
$$
\begin{aligned}
&\frac{1}{\ln 2}\,\Bigl|h_u\bigl(\tfrac{1}{N+1}\bigr) - h_u(0)\Bigr| \\
&\quad \le \frac{1}{(N + 1)\ln 2}
\end{aligned}
$$
이하이다. 따라서 부분합은 $D(u)$로 수렴한다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (ii)에 의해 $\sum_{a \in \mathbb{N}} D(ua) = D(u)$이다. 곧 $L$과 $g$는 일관된다.

(ii) 무한 열의 공간 위의 확률의 (2)의 (ii)를 $L$과 $g$에 쓴 것이다. (iii) 한 글자 $k$로 된 낱말의 구간은 (1)의 (v)에 의해 $\bigl(\frac{1}{k+1}, \frac{1}{k}\bigr)$이다. 길이는 $\frac{1}{k(k+1)}$이고
$$
\begin{aligned}
\frac{1 + \frac{1}{k}}{1 + \frac{1}{k+1}} &= \frac{(k+1)^2}{k(k+2)} \\
&= 1 + \frac{1}{k(k+2)}
\end{aligned}
$$
이다.

**(3)** (i) $\alpha = \alpha_u$, $\beta = \beta_u$로 쓴다. (1)의 (v)에 의해
$$
\begin{aligned}
&\frac{1 + \beta_{au}}{1 + \alpha_{au}} = \frac{1 + \frac{1}{a + \alpha}}{1 + \frac{1}{a + \beta}} \\
&\quad = \frac{a + 1 + \alpha}{a + 1 + \beta} \cdot \frac{a + \beta}{a + \alpha}
\end{aligned}
$$
이다($a \ge 1$이므로 분모는 양수이다). $R_a = \ln(a + \beta) - \ln(a + \alpha)$로 두면 로그의 성질의 (1), (2)에 의해 $(\ln 2)\,g(au) = R_a - R_{a+1}$이다. $a = 1, \dots, N$에 대하여 더하면 $(\ln 2) \sum_{a=1}^{N} g(au) = R_1 - R_{N+1}$이고 $R_1 = (\ln 2)\,g(u)$이다.

(ii) 자연로그의 (3), (6)에 의해
$$
\begin{aligned}
0 \le R_{N+1} &= \ln \frac{N + 1 + \beta}{N + 1 + \alpha} \\
&\le \frac{\beta - \alpha}{N + 1 + \alpha} \le \frac{1}{N + 1}
\end{aligned}
$$
이다. 따라서 (i)의 부분합은 $g(u)$로 수렴하고 $\sum_{a \in \mathbb{N}} g(au) = g(u)$이다. 곧 $g$는 정상이고, 무한 열 위의 정상인 확률과 시프트의 (2)에 의해 $\operatorname{shift}$는 $\gamma$를 보존한다.

(iii) 낱말 $1$의 구간은 $\bigl(\frac{1}{2}, 1\bigr)$이므로 $\lambda_{\mathbb{N}}([1]) = \frac{1}{2}$이다. (1)의 (v)에 의해 낱말 $a1$의 구간은 $\bigl(\frac{1}{a+1}, \frac{2}{2a+1}\bigr)$이고
$$
\begin{aligned}
L(a1) &= \frac{1}{(a+1)(2a+1)} \\
&= 2\Bigl(\frac{1}{2a+1} - \frac{1}{2a+2}\Bigr)
\end{aligned}
$$
이다. $\operatorname{shift}^{-1}([1])$은 둘째 글자가 $1$인 열 전체의 집합이므로, 무한 열의 공간 위의 확률의 (2)의 (ii)에 의해 그 확률은 $\sum_{a \in \mathbb{N}} L(a1)$이다. $a = N$까지의 부분합은
$$
2\Bigl(\sum_{k=1}^{2N+2} \frac{(-1)^{k+1}}{k} - \frac{1}{2}\Bigr)
$$
이고, [[logarithm-power-series|로그함수의 멱급수]]의 (2)에 의해 $2\ln 2 - 1$로 수렴한다. 한편 $L(a1) \le \frac{1}{2a(a+1)}$이고 $a = 1$이면 왼쪽이 $\frac{1}{6}$, 오른쪽이 $\frac{1}{4}$이다. $\frac{1}{a(a+1)} = \frac{1}{a} - \frac{1}{a+1}$이므로 부분합은 모두
$$
\frac{1}{2} - \Bigl(\frac{1}{4} - \frac{1}{6}\Bigr) = \frac{5}{12}
$$
이하이고, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $2\ln 2 - 1 \le \frac{5}{12} < \frac{1}{2}$이다. 따라서 $\operatorname{shift}$는 $\lambda_{\mathbb{N}}$을 보존하지 않고, 무한 열 위의 정상인 확률과 시프트의 (2)에 의해 $L$은 정상이 아니다.

**(4)** (ii) (i)을 $x = \alpha_u$, $y = \beta_u$에 쓰면 모든 낱말 $u$에서 $(\ln 2)\,g(u) \le L(u) \le (2 \ln 2)\,g(u)$이다. $A = [W]_n$이라 하자. 무한 열의 공간 위의 확률의 (2)의 (ii)에 의해 $\lambda_{\mathbb{N}}(A) = \sum_{u \in W} L(u)$이고 $\gamma(A) = \sum_{u \in W} g(u)$이므로, 집합 위의 0 이상인 항의 합의 (3), (4)에서 나온다.

(iii) (ii)와 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 (5)에 의해 $\sum_{n=1}^{\infty} \gamma(A_n) < \infty$인 것은 정확히 $\sum_{n=1}^{\infty} \lambda_{\mathbb{N}}(A_n) < \infty$일 때이다. 덮개열의 나머지 조건 $E \subseteq \limsup_{n \to \infty} A_n$에는 확률이 나오지 않는다.
:::

## 예시와 반례

:::example[거꾸로 읽은 두 낱말]
$u = 12$이면 $p_0, p_1, p_2$는 $0, 1, 2$이고 $q_0, q_1, q_2$는 $1, 1, 3$입니다. 두 끝은 $\tfrac{2}{3}$와 $\tfrac{2 + 1}{3 + 1} = \tfrac{3}{4}$이고 길이는 $\tfrac{1}{12} = \tfrac{1}{3 \cdot 4}$입니다. $v = 21$이면 $q_1 = 2$, $q_2 = 3$이고 구간은 $\bigl(\tfrac{1}{3}, \tfrac{2}{5}\bigr)$, 길이는 $\tfrac{1}{15}$입니다.

길이는 다르지만
$$
\frac{1 + \frac{3}{4}}{1 + \frac{2}{3}} = \frac{1 + \frac{2}{5}}{1 + \frac{1}{3}} = \frac{21}{20}
$$
이므로 두 낱말의 가우스 확률은 같고, 약 $0.0704$입니다.
:::

:::example[첫 숫자의 확률]
$\lambda_{\mathbb{N}}([1])$, $\lambda_{\mathbb{N}}([2])$, $\lambda_{\mathbb{N}}([3])$은 $\tfrac{1}{2}$, $\tfrac{1}{6}$, $\tfrac{1}{12}$입니다. $\gamma([1])$, $\gamma([2])$, $\gamma([3])$은 $\ln \tfrac{4}{3}$, $\ln \tfrac{9}{8}$, $\ln \tfrac{16}{15}$을 $\ln 2$로 나눈 것이고, 약 $0.4150$, $0.1699$, $0.0931$입니다. $[1]$의 확률은 길이보다 작고, $[2]$와 $[3]$의 확률은 길이보다 큽니다.
:::

:::counterexample[숫자가 서로 독립이라는 추측]
$\gamma$가 정상이므로 몇째 숫자를 보아도 $1$일 확률은 $\gamma([1])$로 같습니다. 그렇다고 $\gamma$가 숫자를 서로 상관없이 고르는 베르누이 확률인 것은 아닙니다. 낱말 $11$의 구간은 $\bigl(\tfrac{1}{2}, \tfrac{2}{3}\bigr)$이므로
$$
\begin{aligned}
\gamma([11]) &= \frac{1}{\ln 2}\,\ln \frac{10}{9} \\
&\approx 0.1520
\end{aligned}
$$
이고, $\gamma([1])^2 \approx 0.1723$보다 작습니다. $1$ 바로 뒤에는 $1$이 조금 덜 나옵니다.
:::

## 확인 질문

:::check[$\gamma$에 대하여 둘째 숫자가 2 이상일 확률은 얼마인가?]
$\tfrac{1}{\ln 2}\ln \tfrac{3}{2}$, 약 $0.585$입니다. (3)의 (ii)에 의해 둘째 숫자가 $1$일 확률은 첫 숫자가 $1$일 확률과 같고, 그것은 $\tfrac{1}{\ln 2}\ln \tfrac{4}{3}$입니다. 전체에서 빼면 $\ln 2 - \ln \tfrac{4}{3} = \ln \tfrac{3}{2}$입니다. 첫 숫자마다 나누어 무한히 많은 구간의 확률을 더하지 않아도 됩니다.
:::

:::check[낱말 23 의 구간은 무엇이고, $h_u(0)$과 $h_u(1)$ 가운데 큰 쪽은 어느 것인가?]
$p_1, p_2$는 $1, 3$이고 $q_1, q_2$는 $2, 7$입니다. $h_u(0) = \tfrac{3}{7}$, $h_u(1) = \tfrac{3 + 1}{7 + 2} = \tfrac{4}{9}$이고 길이가 $2$로 짝수이므로 큰 쪽은 $h_u(1) = \tfrac{4}{9}$입니다. 길이는 $\tfrac{1}{7 \cdot 9} = \tfrac{1}{63}$입니다.
:::
