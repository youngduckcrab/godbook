---
title: 의사난수 순열
title_en: Pseudorandom Permutations
aliases: [의사 난수 순열, 블록 암호, 강한 의사난수 순열, 함수와 순열 바꾸기, PRP, pseudorandom permutation, block cipher, strong pseudorandom permutation, switching lemma]
kind: definition
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 열쇠마다 순열이고, 물어볼 수만 있는 공격자에게 고르게 뽑은 순열처럼 보이는 함수를 의사난수 순열이라 한다. 고르게 뽑은 순열과 고르게 뽑은 함수는 질문이 적으면 거의 구별되지 않고, 질문이 순열의 크기의 제곱근만큼 많아지면 구별된다는 것을 증명한다. 역방향으로도 물을 수 있는 공격자를 견디는 강한 꼴도 정의한다.
requires: [pseudorandom-function, adversary-with-queries, computational-indistinguishability, transcript-probability-bound, birthday-problem, symmetric-group, number-of-injections, uniform-distribution, exponential-function, laws-of-exponential-function, finite-product-of-reals, properties-of-probability, order-properties-of-reals]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 22 와 그 뒤의 문단, p. 27–28; 12.1절 Pseudorandom Permutations, p. 75–76; Lemma 55 와 그 증명, p. 80; 5.3.1절과 Exercise 5, p. 29"
    checked: original
    note: "Definition 22 는 순열과 그 역에 모두 물을 수 있는 공격자로 정의한다. 이 항목에서는 그것을 강한 의사난수 순열이라 하고, 앞쪽으로만 묻는 약한 꼴을 의사난수 순열이라 한다. Lemma 55 는 양쪽으로 묻되 답을 아는 것은 다시 묻지 않는 공격자에게 무작위 단어로 답하는 것과 무작위 순열로 답하는 것을 견준다. (2)는 앞쪽으로만 묻는 모든 공격자에게 무작위 함수와 무작위 순열을 견준다. 반례 '값을 원문처럼 쓰면 같은 것이 드러난다'는 Exercise 5 의 뒤쪽 절반과 겹친다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "Pseudorandom permutations / block ciphers, lec_05_prf-from-prg.md:175–193, #PRPdef; Encryption modes, lec_05_prf-from-prg.md:254"
    checked: original
    note: "열쇠마다 순열이고 역을 쉽게 계산할 수 있는 의사난수 함수로 정의한다. 무작위 함수와 무작위 순열을 적은 질문으로 구별할 수 없다는 것을 말로 설명한다. (2)가 그 설명을 증명한다. 순열의 값을 그대로 암호문으로 쓰면 안 된다는 것은 254줄에도 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
응답자와 공격자는 [[adversary-with-queries|공격자와 응답자]]의 것이고, $[\varphi]$, 균등한 무작위 함수 $\rho$, 의사난수 함수는 [[pseudorandom-function|의사난수 함수]], $\approx_{s,q,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $n, k \ge 1$과 $q, s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고 $N = 2^n$이다. $0 \le d \le N$인 정수 $d$에 대하여 $(N)_d = N(N - 1)\cdots(N - d + 1)$이고 $(N)_0 = 1$이다. 이것은 [[number-of-injections|단사의 개수]]의 $P(N, d)$이다.

**균등한 무작위 순열.** $\{0, 1\}^n$의 순열은 $\{0, 1\}^n$에서 자기 자신으로 가는 전단사, 곧 $\{0, 1\}^n$ 위의 [[symmetric-group|대칭군]]의 원소이다. 순열 전체에서 [[uniform-distribution|균등하게]] 뽑은 순열을 $\pi$로 쓰고 **균등한 무작위 순열**이라 한다.

**양쪽으로 답하는 응답자.** 유한 확률공간의 $\omega$마다 $\{0, 1\}^n$의 순열 $\varphi_\omega$가 정해져 있을 때, 여는 단어가 $0$이고 길이 $n + 1$인 질문 $0x$에 $\varphi_\omega(x)$로, $1y$에 $\varphi_\omega^{-1}(y)$로 답하는 응답자를 $[\varphi^{\pm}]$로 쓴다.

**의사난수 순열.** $E : \{0, 1\}^k \times \{0, 1\}^n \to \{0, 1\}^n$이 함수이고 모든 $K \in \{0, 1\}^k$에서 $E_K(x) = E(K, x)$로 정한 $E_K$가 순열이라 하자. $K$는 $\{0, 1\}^k$에서 균등하게 뽑는다. $[E_K] \approx_{s,q,\varepsilon} [\pi]$이면 $E$를 **$(s, q, \varepsilon)$-의사난수 순열**(pseudorandom permutation)이라 하고, $[E_K^{\pm}] \approx_{s,q,\varepsilon} [\pi^{\pm}]$이면 **강한 $(s, q, \varepsilon)$-의사난수 순열**(strong pseudorandom permutation)이라 한다.

다음이 성립한다. $\rho$는 $\{0, 1\}^n$에서 $\{0, 1\}^n$으로 가는 균등한 무작위 함수이다.

1. (순열의 값) $x_1, \dots, x_d$가 서로 다르고 $y_1, \dots, y_d$도 서로 다른 $\{0, 1\}^n$의 단어이면 $P(\pi(x_i) = y_i,\ 1 \le i \le d) = 1/(N)_d$이다.
2. (함수와 순열 바꾸기) 모든 $s$에서 $[\rho] \approx_{s,q,\varepsilon_q} [\pi]$이다. 여기서
   $$
   \varepsilon_q = \frac{q(q - 1)}{2^{n+1}}
   $$
   이다. 따라서 $E$가 $(s, q, \varepsilon)$-의사난수 순열이면 $(s, q, \varepsilon + \varepsilon_q)$-의사난수 함수이다. 거꾸로 $E_K$가 모두 순열이고 $E$가 $(s, q, \varepsilon)$-의사난수 함수이면 $(s, q, \varepsilon + \varepsilon_q)$-의사난수 순열이다.
3. (생일 공격) $2 \le q \le N$이고 $s \ge \frac{1}{2}q(q - 1)(5n + 1)$이라 하자. 모든 $E_K$가 순열이고 $E$가 $(s, q, \varepsilon)$-의사난수 함수이면
   $$
   \varepsilon \ge 1 - \exp\Bigl(-\frac{q(q - 1)}{2^{n+1}}\Bigr)
   $$
   이다.
4. (강한 것은 약한 것이다) 강한 $(s, q, \varepsilon)$-의사난수 순열은 $(s, q, \varepsilon)$-의사난수 순열이다.
:::

:::english
Responders and adversaries, $[\varphi]$, uniformly random functions $\rho$, pseudorandom functions and $\approx_{s,q,\varepsilon}$ are as in the corresponding entries. Here $n, k \ge 1$ and $q, s \ge 0$ are integers, $\varepsilon \ge 0$ is real, and $N = 2^n$. For an integer $0 \le d \le N$ let $(N)_d = N(N - 1)\cdots(N - d + 1)$, with $(N)_0 = 1$; this is the number $P(N, d)$ of injections.

**Uniformly random permutations.** A permutation of $\{0, 1\}^n$ is a bijection from $\{0, 1\}^n$ to itself, that is, an element of the symmetric group on $\{0, 1\}^n$. A permutation drawn uniformly from all of them is written $\pi$ and called a **uniformly random permutation**.

**Responders answering in both directions.** When a permutation $\varphi_\omega$ of $\{0, 1\}^n$ is given for each $\omega$ in a finite probability space, $[\varphi^{\pm}]$ denotes the responder whose opening word is $0$ and which answers the query $0x$ of length $n + 1$ with $\varphi_\omega(x)$ and the query $1y$ with $\varphi_\omega^{-1}(y)$.

**Pseudorandom permutations.** Let $E : \{0, 1\}^k \times \{0, 1\}^n \to \{0, 1\}^n$ be a function such that $E_K$, defined by $E_K(x) = E(K, x)$, is a permutation for every $K \in \{0, 1\}^k$. Draw $K$ uniformly from $\{0, 1\}^k$. If $[E_K] \approx_{s,q,\varepsilon} [\pi]$, then $E$ is an **$(s, q, \varepsilon)$-pseudorandom permutation**; if $[E_K^{\pm}] \approx_{s,q,\varepsilon} [\pi^{\pm}]$, it is a **strong $(s, q, \varepsilon)$-pseudorandom permutation**.

The following hold. Here $\rho$ is a uniformly random function from $\{0, 1\}^n$ to $\{0, 1\}^n$.

1. (Values of a permutation) If $x_1, \dots, x_d$ are distinct and $y_1, \dots, y_d$ are distinct words in $\{0, 1\}^n$, then $P(\pi(x_i) = y_i,\ 1 \le i \le d) = 1/(N)_d$.
2. (Switching between functions and permutations) $[\rho] \approx_{s,q,\varepsilon_q} [\pi]$ for all $s$, where
   $$
   \varepsilon_q = \frac{q(q - 1)}{2^{n+1}}.
   $$
   Hence an $(s, q, \varepsilon)$-pseudorandom permutation $E$ is an $(s, q, \varepsilon + \varepsilon_q)$-pseudorandom function. Conversely, if all $E_K$ are permutations and $E$ is an $(s, q, \varepsilon)$-pseudorandom function, then it is an $(s, q, \varepsilon + \varepsilon_q)$-pseudorandom permutation.
3. (Birthday attack) Let $2 \le q \le N$ and $s \ge \frac{1}{2}q(q - 1)(5n + 1)$. If all $E_K$ are permutations and $E$ is an $(s, q, \varepsilon)$-pseudorandom function, then
   $$
   \varepsilon \ge 1 - \exp\Bigl(-\frac{q(q - 1)}{2^{n+1}}\Bigr).
   $$
4. (Strong implies weak) A strong $(s, q, \varepsilon)$-pseudorandom permutation is an $(s, q, \varepsilon)$-pseudorandom permutation.
:::

## 직관

놀이공원의 물품 보관함을 생각해 봅시다. 짐마다 번호표를 하나씩 주는데, 두 짐에 같은 번호를 주면 안 됩니다. 순열은 이런 번호표입니다. 서로 다른 입력은 반드시 서로 다른 값을 받습니다. 균등한 무작위 함수는 번호를 아무렇게나 부르므로 가끔 두 짐에 같은 번호를 줍니다. 둘을 가려내는 방법은 사실상 하나, 같은 번호가 나오는지 지켜보는 것입니다.

같은 번호는 언제쯤 나올까요? [[birthday-problem|생일 문제]]가 답을 압니다. 번호가 $2^n$가지이면 질문이 $2^{n/2}$번쯤 되어야 같은 답이 나올 만해집니다. (2)는 그보다 훨씬 적게 물으면 구별할 수 없다는 것이고, (3)은 그만큼 물으면 정말로 구별된다는 것입니다.

순열이어야 하는 까닭은 되돌리기 위해서입니다. 값 $E_K(x)$만 보내고 열쇠를 아는 사람이 $x$를 찾아내게 하려면 $E_K$가 전단사여야 합니다. 열쇠마다 순열을 정해 주는 이런 $E$를 블록 암호라고도 부릅니다. 되돌리는 계산을 공격자가 시켜 볼 수 있는 상황까지 견디는 것이 강한 꼴입니다.

질문 하나마다 서로 다른 답을 주는 것만으로 "무작위처럼 보인다"고 할 수는 없습니다. 항등함수도 순열입니다. 정의는 균등한 무작위 순열과 견주어 구별되지 않을 것을 요구합니다.

## 성질의 증명

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ", [[computational-indistinguishability|계산으로 구별되지 않음]]의 번호를 "CI", [[pseudorandom-function|의사난수 함수]]의 번호를 "RF"를 붙여 인용한다.

**(1)** [[number-of-injections|단사의 개수]]의 (8)에 의해 원소가 $N$개인 집합의 순열은 $P(N, N)$개이다. $\pi(x_i) = y_i$를 정한 순열은 $\{0, 1\}^n - \{x_1, \dots, x_d\}$에서 $\{0, 1\}^n - \{y_1, \dots, y_d\}$로 가는 전단사와 하나씩 짝이 맞으므로 $P(N - d, N - d)$개이다($d = N$이면 $1$개이다). 같은 항목의 (5)의 (ii)에 의해 $P(N, d) \cdot P(N - d, N - d) = P(N, N)$이므로 두 수의 비는 $1/(N)_d$이다.

**(2)** [[transcript-probability-bound|대화 기록의 확률로 하는 어림]]의 (2)를 $\mathcal{R} = [\pi]$, $\mathcal{R}' = [\rho]$에 쓴다. $\tau = (0, x_1, y_1, \dots, x_q, y_q)$라 하고, $x_i \ne x_j$이고 $y_i = y_j$인 $i < j$가 있는 $\tau$ 전체의 집합을 $B$라 하자.

$p_{[\rho]}(\tau) > 0$이고 $\tau \notin B$이면 $x_i = x_j$인 것은 정확히 $y_i = y_j$일 때이다. 서로 다른 $x_i$의 개수를 $d$라 하면 $d \le N$이고, RF (1)과 이 항목의 (1)에 의해
$$
\begin{aligned}
p_{[\pi]}(\tau) &= \frac{1}{(N)_d} \ge \frac{1}{N^d} \\
&= p_{[\rho]}(\tau)
\end{aligned}
$$
이다. 곧 $\eta = 0$으로 둘 수 있다.

$\mathcal{A}$를 질문을 $q$번 하는 공격자라 하자. RF (2)의 (i)과 AQ (8)에 의해 $[\rho]$에서의 대화 기록은 미루어 정하는 응답자 $\mathcal{L}$에서의 대화 기록과 분포가 같다. $\mathcal{L}$에서 대화 기록이 $B$에 속하면, 처음 나온 자리가 서로 다른 두 질문의 답이 같으므로 $u_g = u_h$인 $g \ne h$가 있다. $u_1, \dots, u_q$는 서로 독립이고 균등하므로 [[birthday-problem|생일 문제]]의 (3)에 의해 그 확률은 $C(q, 2)/N = \varepsilon_q$ 이하이다. 곧 $\delta = \varepsilon_q$로 둘 수 있고 첫 주장이 나온다. 뒤의 두 주장은 CI (1)로 $[E_K]$, $[\pi]$, $[\rho]$를 이은 것이다.

**(3)** 서로 다른 단어 $q$개를 조언에 적어 두고 차례로 물은 뒤, 답 가운데 같은 것이 있으면 $1$, 없으면 $0$을 내는 공격자를 생각하자. 답의 쌍 $C(q, 2)$개를 견주는 데 쌍마다 $5n$개, 그 결과의 논리합에 $C(q, 2) - 1$개 이하의 게이트가 들므로(AQ (4)) 크기는 $s$ 이하이다. $[E_K]$에서는 늘 $0$을 낸다. $[\rho]$에서 답이 모두 다를 확률은 RF (1)에 의해 서로 독립이고 균등한 단어 $q$개가 모두 다를 확률이고, [[birthday-problem|생일 문제]]의 (2)에 의해
$$
\begin{aligned}
&\prod_{i=0}^{q-1}\Bigl(1 - \frac{i}{N}\Bigr) \\
&\le \prod_{i=0}^{q-1}\exp\Bigl(-\frac{i}{N}\Bigr) \\
&= \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr)
\end{aligned}
$$
이다. 부등식과 등식은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (1)이다. 이점은 $1$에서 이 확률을 뺀 것이다.

**(4)** $x$를 받아 $0x$를 묻고 답을 그대로 전하는 중계자는 $0$을 상태에 적어 두면 게이트를 쓰지 않는다. 이 중계자가 $[E_K^{\pm}]$에게 물으면 $[E_K]$처럼, $[\pi^{\pm}]$에게 물으면 $[\pi]$처럼 답한다. CI (2)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[한 글자의 순열]
$n = 1$이면 $\{0, 1\}$의 순열은 항등함수와 두 글자를 맞바꾸는 것, 둘뿐입니다. $0$과 $1$을 물으면 $\pi$의 두 답은 늘 다르고, $\rho$의 두 답은 확률 $\frac{1}{2}$로 같습니다. 이점이 $\frac{1}{2}$이고, (2)의 $\varepsilon_2 = \frac{2 \cdot 1}{4} = \frac{1}{2}$과 같습니다. 이때 (2)의 어림은 더 줄일 수 없습니다. 한 글자의 열쇠로 $E_K(x) = K \oplus x$라 하면 $E_K$는 정확히 균등한 무작위 순열이므로, $E$는 모든 $s$, $q$에서 강한 $(s, q, 0)$-의사난수 순열입니다.
:::

:::example[64글자와 128글자의 차이]
$q = 2^{32}$라 합시다. $n = 64$이면 $\varepsilon_q$는 $\frac{1}{2}$보다 조금 작고, (3)의 이점은 약 $1 - e^{-1/2} \approx 0.39$입니다. 이만큼 물으면 순열이라는 사실이 드러납니다. $n = 128$이면 $\varepsilon_q < 2^{64}/2^{129} = 2^{-65}$입니다. 같은 횟수로는 순열과 함수의 차이를 볼 수 없습니다. 블록의 길이가 두 배가 되면 견디는 질문의 횟수는 대략 제곱이 됩니다.
:::

:::counterexample[값을 원문처럼 쓰면 같은 것이 드러난다]
$E$가 아무리 좋은 의사난수 순열이라도, 같은 열쇠로 $x$와 $x'$을 넣어 $E_K(x)$와 $E_K(x')$을 보내면 두 값이 같은지로 $x = x'$인지가 드러납니다. $E_K$가 전단사이므로 언제나 정확합니다. 의사난수 순열은 질문한 값이 무작위처럼 보인다는 것이지, 그 값을 그대로 암호문으로 써도 된다는 것이 아닙니다.
:::

## 확인 질문

:::check[$q = 1$이면 $[\rho]$와 $[\pi]$는 얼마나 다른가?]
$\varepsilon_1 = 0$이므로 구별되지 않습니다. 입력 하나에서의 값은 둘 다 $\{0, 1\}^n$에서 균등합니다.
:::

:::check[(2)를 $\rho$ 대신 양쪽으로 답하는 응답자에 쓸 수 있는가?]
그대로는 쓸 수 없습니다. $\rho$는 전단사가 아닐 수 있어 $\rho^{-1}$이 없으므로 $[\rho^{\pm}]$를 정할 수 없습니다. 양쪽으로 묻는 공격자는 순열끼리만 견줍니다.
:::
