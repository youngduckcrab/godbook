---
title: 이산 확률공간 위의 독립인 사건의 열
title_en: Sequences of Independent Events on a Discrete Probability Space
aliases: [독립인 사건의 무한열, 서로 독립인 사건의 개수와 결과의 개수, independent events on a discrete probability space, no infinite independent sequence]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 이산 확률공간에서 확률이 0 과 1 사이인 서로 독립인 사건 n 개가 있으면 확률이 양수인 결과가 2ⁿ 개 이상 있다. 처음 몇 개를 잡아도 늘 서로 독립인 사건의 무한열의 확률들이 0 과 1 에서 한 양수만큼 떨어져 있을 수는 없고, 처음 몇 개를 잡아도 늘 서로 독립이고 같은 분포를 갖는 확률변수의 무한열은 확률 1 로 상수이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, well-ordering-principle, even-and-odd, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-product-of-reals, sequence, limit-of-sequence, geometric-sequence-limit, limits-preserve-inequalities, sequence-of-sets, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, uniform-distribution, mutually-independent-events, product-probability-space, random-variable-and-its-distribution, independent-random-variables]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, 연습문제 50 (p.159), Definition 4.2 와 그 뒤 문단 (p.141), 연습문제 33 (p.155), 연습문제 54 (p.160); 2.2절 Continuous Density Functions, Example 2.18 (p.69); 6.2절 연습문제 26 (p.267); 8.1절 연습문제 15, 16 (p.314)
    checked: original
    note: "출처에 이 정리는 명제로 없다(검색어 'at least 2', 'must have at least', 'mutually independent events', 'sequence of mutually', 'infinite sequence of', 'infinitely many', 'cannot … independent' 로 책 전체를 찾고 4.1절 연습문제 1–63 과 8.1절 연습문제 1–17 을 처음부터 읽었다). 가장 가까운 것은 4.1절 연습문제 50(p.159)으로, 서로 독립인 사건 A_1, …, A_n 의 확률이 모두 0 과 1 사이이면 Ω 가 2ⁿ 개 이상의 점을 가져야 함을 보이라고 한다. 이것이 (2)의 (ii)의 마지막 문장이고, (2)의 (ii)는 Ω 대신 확률이 양수인 결과의 집합 Ω₊ 로 센다. 출처 Definition 4.2(p.141)는 서로 독립의 정의와 같은 조건으로 'Ā_j = A_j 또는 Ã_j 인 모든 열에서 P(Ā_1 ∩ ⋯ ∩ Ā_n) = P(Ā_1)⋯P(Ā_n)' 을 들고 n = 3 의 증명을 연습문제 33(p.155)으로 돌린다. 그 교집합이 이 항목의 C_K 이다. 출처는 서로 독립인 사건과 확률변수의 무한열을 표본공간을 밝히지 않고 쓴다: 6.2절 연습문제 26(p.267)은 베르누이 시행에서 성공 사이의 시행 횟수 X_1, X_2, … 가 'an independent trials process' 라고 적고, 8.1절 연습문제 16(p.314)은 'an infinite sequence of mutually independent events A1, A2, …' 를 가정한다. 끝없이 동전을 던지는 실험에 대해서는 Example 2.18(p.69)이 그 표본공간을 0 과 1 사이의 실수로 나타내는 연속 표본공간으로 보고, 8.1절 연습문제 15(p.314)가 그 예를 가리키며 강한 큰 수의 법칙을 말할 표본공간을 묻는다. 반례 '원소가 다섯 개인 균등 확률공간'은 출처 4.1절 연습문제 54 의 (b)와 (d)(p.160)와 같은 발상이다. 그 연습문제는 균등 확률공간에서 독립을 힌트의 c/51 = (a/51)·(b/51) 꼴의 개수 등식으로 바꾸고, (b)에서는 51 = 3·17 과 사건의 크기로 무늬로 정한 사건과 숫자로 정한 사건 사이의 독립을 막고, (d)에서는 53 이 소수라는 것으로 공집합도 전체도 아닌 독립인 두 사건을 막는다. 확인 질문 '원소가 여섯 개인 균등 확률공간에 확률이 $0$과 $1$ 사이인 서로 독립인 사건 세 개가 있을 수 있는가?'는 연습문제 50 의 n = 3 인 경우이다. 확인 질문 '공평한 동전을 세 번 던지는 베르누이 시행의 확률공간에서 $S_1$, $S_2$, $S_3$에 대해 (2)의 (ii)의 부등식은 등호인가?'는 출처 p.141 이 베르누이 시행의 결과의 열이 서로 독립인 사건의 열을 이룬다고 적는 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(등호 조건의 𝔼 = ∞ 경우, 출처의 'Markov … inequality' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 사건, 확률 $P$, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 길이 $n$인 사건의 열, 그 교집합 $\bigcap_{k=1}^{n} A_k$, 서로 독립은 [[mutually-independent-events|여러 사건의 독립]]의 것이다. 집합열은 [[sequence-of-sets|집합열]]의 것이고, 길이 $n$인 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 확률변수, $\{X = x\}$와 $P(X = x)$, 같은 분포를 갖는다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 확률변수의 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 멱집합 $\mathscr{P}(A)$는 [[power-set|멱집합]] 항목, $\{1, \dots, n\}$은 [[finite-set|유한집합]] 항목, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]] 항목의 것이고, $2^n$은 정수의 거듭제곱이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률이고, $\Omega_{+} = \{\omega \in \Omega : m(\omega) > 0\}$이다.

**조각.** $n$을 자연수, $A_1, \dots, A_n$을 길이 $n$인 사건의 열이라 하자. $K \subseteq \{1, \dots, n\}$와 $k \in \{1, \dots, n\}$마다 $k \in K$이면 $B_{K,k} = \Omega - A_k$, $k \notin K$이면 $B_{K,k} = A_k$로 두고, $k$번째 항이 $B_{K,k}$인 길이 $n$인 사건의 열의 교집합을
$$
C_K = \bigcap_{k=1}^{n} B_{K,k}
$$
로 쓴다. 또 $\omega \in \Omega$마다 $\kappa(\omega) = \{k \in \{1, \dots, n\} : \omega \notin A_k\}$로 쓴다.

다음이 성립한다.

1. (결과가 드는 조각) 위의 기호에서 $\omega \in \Omega$이고 $K \subseteq \{1, \dots, n\}$이면, $\omega \in C_K$인 것은 정확히 $K = \kappa(\omega)$일 때이다. 따라서 모든 $\omega \in \Omega$는 $C_{\kappa(\omega)}$의 원소이고, $K \ne L$이면 $C_K \cap C_L = \emptyset$이다.
2. (서로 독립인 $n$개의 사건) 위의 기호에서 $A_1, \dots, A_n$이 서로 독립이라 하자.
   - (i) 모든 $K \subseteq \{1, \dots, n\}$에서 $P(C_K) = P(B_{K,1}) \cdots P(B_{K,n})$이다. 모든 $\omega \in \Omega$에서 $m(\omega) \le P(C_{\kappa(\omega)})$이다.
   - (ii) 이에 더해 모든 $k$에서 $0 < P(A_k) < 1$이면, 모든 $K$에서 $P(C_K) > 0$이고, $\omega \in \Omega_{+}$에 $\kappa(\omega)$를 대응시키는 함수 $\Omega_{+} \to \mathscr{P}(\{1, \dots, n\})$는 전사이다. 따라서 $\Omega_{+}$가 유한집합이면 $|\Omega_{+}| \ge 2^n$이고, 특히 $\Omega$가 유한집합이면 $|\Omega| \ge 2^n$이다.
3. (사건의 무한열) $(A_j)$가 $\Omega$의 집합열이고, 모든 자연수 $n$에서 처음 $n$개의 항으로 이루어진 길이 $n$인 사건의 열 $A_1, \dots, A_n$이 서로 독립이라 하자.
   - (i) 실수 $r$가 모든 자연수 $j$에서 $P(A_j) \le r$이고 $1 - P(A_j) \le r$를 만족하면, 모든 $\omega \in \Omega$와 모든 자연수 $n$에서 $m(\omega) \le r^n$이다.
   - (ii) (i)의 가정을 만족하는 실수 $r$ 가운데 $r < 1$인 것은 없다. 곧 양의 실수 $\delta$로서 모든 자연수 $j$에서 $\delta \le P(A_j) \le 1 - \delta$인 것은 없다.
4. (확률변수의 무한열) 함수 $\mathbb{N} \times \Omega \to \mathbb{R}$가 주어져 있고, 자연수 $j$마다 $\omega$에서의 값이 그 함수의 $(j, \omega)$에서의 값인 확률변수를 $X_j$라 하자. 모든 자연수 $n$에서 $X_1, \dots, X_n$이 서로 독립이고 모든 자연수 $j$에서 $X_j$와 $X_1$이 같은 분포를 가지면, 어떤 실수 $c$에서 $P(X_1 = c) = 1$이고, 이때 모든 자연수 $j$에서 $P(X_j = c) = 1$이다.
:::

:::english
Discrete probability spaces, events, the probability $P$, and probability mass functions are as in the entry on discrete probability spaces, and sequences of events of length $n$, their intersection $\bigcap_{k=1}^{n} A_k$, and mutual independence are as in the entry on mutual independence of events. Sequences of sets are as in the entry on sequences of sets, and the product of a sequence of real numbers of length $n$ is as in the entry on finite products of real numbers. Random variables, $\{X = x\}$ and $P(X = x)$, and being identically distributed are as in the entry on random variables and their distributions, and mutual independence of random variables is as in the entry on independent random variables. The power set $\mathscr{P}(A)$, the set $\{1, \dots, n\}$, and the number of elements $|A|$ are as in the corresponding entries, and $2^n$ is a power of an integer. Below, $(\Omega, m)$ is a discrete probability space, $P$ is its probability, and $\Omega_{+} = \{\omega \in \Omega : m(\omega) > 0\}$.

**Pieces.** Let $n$ be a natural number and $A_1, \dots, A_n$ a sequence of events of length $n$. For $K \subseteq \{1, \dots, n\}$ and $k \in \{1, \dots, n\}$, put $B_{K,k} = \Omega - A_k$ if $k \in K$ and $B_{K,k} = A_k$ if $k \notin K$, and write
$$
C_K = \bigcap_{k=1}^{n} B_{K,k}
$$
for the intersection of the sequence of events of length $n$ whose $k$th term is $B_{K,k}$. For $\omega \in \Omega$, write $\kappa(\omega) = \{k \in \{1, \dots, n\} : \omega \notin A_k\}$.

The following hold.

1. (The piece containing an outcome) In the notation above, if $\omega \in \Omega$ and $K \subseteq \{1, \dots, n\}$, then $\omega \in C_K$ exactly when $K = \kappa(\omega)$. Hence every $\omega \in \Omega$ is an element of $C_{\kappa(\omega)}$, and $C_K \cap C_L = \emptyset$ whenever $K \ne L$.
2. ($n$ mutually independent events) In the notation above, suppose $A_1, \dots, A_n$ are mutually independent.
   - (i) For every $K \subseteq \{1, \dots, n\}$, $P(C_K) = P(B_{K,1}) \cdots P(B_{K,n})$. For every $\omega \in \Omega$, $m(\omega) \le P(C_{\kappa(\omega)})$.
   - (ii) If moreover $0 < P(A_k) < 1$ for every $k$, then $P(C_K) > 0$ for every $K$, and the function $\Omega_{+} \to \mathscr{P}(\{1, \dots, n\})$ sending $\omega \in \Omega_{+}$ to $\kappa(\omega)$ is surjective. Consequently, if $\Omega_{+}$ is finite then $|\Omega_{+}| \ge 2^n$; in particular, if $\Omega$ is finite then $|\Omega| \ge 2^n$.
3. (Infinite sequences of events) Let $(A_j)$ be a sequence of subsets of $\Omega$ such that for every natural number $n$ the sequence of events $A_1, \dots, A_n$ of length $n$ formed by the first $n$ terms is mutually independent.
   - (i) If a real number $r$ satisfies $P(A_j) \le r$ and $1 - P(A_j) \le r$ for every natural number $j$, then $m(\omega) \le r^n$ for every $\omega \in \Omega$ and every natural number $n$.
   - (ii) No real number $r$ satisfying the hypothesis of (i) has $r < 1$. That is, there is no positive real number $\delta$ with $\delta \le P(A_j) \le 1 - \delta$ for every natural number $j$.
4. (Infinite sequences of random variables) Suppose a function $\mathbb{N} \times \Omega \to \mathbb{R}$ is given, and for each natural number $j$ let $X_j$ be the random variable whose value at $\omega$ is the value of that function at $(j, \omega)$. If $X_1, \dots, X_n$ are mutually independent for every natural number $n$ and $X_j$ and $X_1$ are identically distributed for every natural number $j$, then $P(X_1 = c) = 1$ for some real number $c$, and then $P(X_j = c) = 1$ for every natural number $j$.
:::

## 직관

사건 하나는 표본공간을 그 사건과 여사건의 두 조각으로 나눕니다. 사건이 $n$개이면 "어느 사건에 들고 어느 사건에 들지 않는가"로 $2^n$개의 조각 $C_K$(비어 있을 수도 있습니다)가 생기고, 각 결과는 그 가운데 정확히 하나에 듭니다((1)). 사건들이 서로 독립이면 조각의 확률은 사건이나 여사건의 확률의 곱이므로, 확률이 모두 $0$과 $1$ 사이이면 모든 조각의 확률이 양수입니다. 확률이 양수인 조각에는 확률이 양수인 결과가 적어도 하나 있어야 하므로, 그런 결과가 $2^n$개 이상 필요합니다((2)).

비유하자면 스무고개입니다. 예·아니오로 답하는 독립인 질문 $n$개가 모두 답이 정해지지 않은 질문이려면, 답의 $2^n$가지 조합마다 그 조합으로 답하는 결과가 있어야 합니다. 질문이 끝없이 이어지면 한 결과가 드는 조각은 질문을 할 때마다 좁아지고, 그 조각의 확률이 매번 $r$배 이하로 줄면 그 결과의 확률은 $r^n$ 이하입니다((3)의 (i)). $r < 1$이면 모든 결과의 확률이 $0$이 되어 합이 $1$일 수 없습니다. 여기서 $r$가 모든 질문에 공통인 수라는 것이 쓰입니다.

그래서 공평한 동전을 끝없이 던지는 실험의 "$j$번째에 앞면"이라는 사건들은 한 이산 확률공간 위에 함께 놓일 수 없습니다((3)의 (ii)에 $\delta = 1/2$). 처음 몇 개를 잡아도 서로 독립이고 모두 같은 분포를 갖는 확률변수의 무한열도, 확률 $1$로 상수인 것밖에 없습니다((4)). 동전을 $n$번 던지는 실험은 $n$마다 [[product-probability-space|곱 확률공간]] 위에서 다룰 수 있지만, 모든 $j$에서의 $j$번째 던지기를 한 이산 확률공간에 함께 담을 수는 없습니다.

## 증명

:::idea
$\omega$가 드는 조각 $C_{\kappa(\omega)}$의 확률은 서로 독립에 의해 $n$개의 확률의 곱이고, $m(\omega)$는 그 이하이다. 곱의 인수가 모두 양수이면 모든 조각에 확률이 양수인 결과가 있고, 인수가 모두 $r$ 이하이면 $m(\omega) \le r^n$이다.
:::

:::hint
$\omega \in B_{K,k}$인 것은 "$k \in K$"와 "$\omega \notin A_k$"가 함께 참이거나 함께 거짓일 때입니다. 이것을 모든 $k$에 대해 모으면 (1)입니다.
:::

:::hint
(4)에서는 $P(X_1 = x) > 0$인 값 $x$를 하나 잡아 $A_j = \{X_j = x\}$로 두고 (3)을 씁니다. 그런 $x$가 있다는 것은 분포의 합이 $1$이라는 데에서 나옵니다.
:::

:::proof
[[mutually-independent-events|여러 사건의 독립]]의 번호를 "독립의 (3)"처럼, [[properties-of-probability|확률의 기본 성질]]의 번호를 "기본 성질의 (1)"처럼, [[finite-product-of-reals|실수의 유한 곱]]의 번호를 "곱의 (1)"처럼, [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의 (4)"처럼 쓴다. 실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)를 쓴다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 모든 $\omega$에서 $0 \le m(\omega)$이고 $m(\omega) = P(\{\omega\})$이며, 모든 사건의 확률은 $0$ 이상 $1$ 이하인 실수이다.

먼저 실수의 유한 곱에 관한 두 사실을 보인다. 아래에서 $n$은 $0$ 이상인 정수이고 $a_1, \dots, a_n$, $b_1, \dots, b_n$은 길이 $n$인 실수의 열이다.

- (가) 모든 $i$에서 $0 \le a_i \le b_i$이면 $0 \le a_1 \cdots a_n \le b_1 \cdots b_n$이다.
- (나) 모든 $i$에서 $0 < a_i$이면 $0 < a_1 \cdots a_n$이다.

[[mathematical-induction|수학적 귀납법]]을 시작점 $0$으로 쓴다. $n = 0$이면 두 곱은 빈 곱 $1$이고 순서의 (5)의 (ii)에 의해 $0 < 1$, 순서의 (1)의 (iv)에 의해 $1 \le 1$이다. 길이 $n$인 모든 열에서 (가), (나)가 성립한다고 하고 길이 $n + 1$인 열을 보자. 처음 $n$개의 항의 곱을 $p = a_1 \cdots a_n$, $q = b_1 \cdots b_n$이라 하면 곱의 (1)에 의해 $a_1 \cdots a_{n+1} = p\,a_{n+1}$, $b_1 \cdots b_{n+1} = q\,b_{n+1}$이다. (가)의 가정 아래 귀납 가정에 의해 $0 \le p \le q$이고 $0 \le a_{n+1} \le b_{n+1}$이므로, 순서의 (4)의 (iv)에 의해 $0 \le p\,a_{n+1}$이고 순서의 (11)의 (i)에 의해 $p\,a_{n+1} \le q\,b_{n+1}$이다. (나)의 가정 아래 귀납 가정에 의해 $0 < p$이고 $0 < a_{n+1}$이므로, 순서의 (4)의 (i)과 (K9)에 의해 $0 = 0 \cdot a_{n+1} < p\,a_{n+1}$이다.

**1의 증명.** $k \in \{1, \dots, n\}$이라 하자. $k \in K$이면 $B_{K,k} = \Omega - A_k$이고 $\omega \in \Omega$이므로, [[set-operations|차집합]]의 정의에 의해 $\omega \in B_{K,k}$인 것은 정확히 $\omega \notin A_k$, 곧 $k \in \kappa(\omega)$일 때이다. $k \notin K$이면 $B_{K,k} = A_k$이므로 $\omega \in B_{K,k}$인 것은 정확히 $\omega \in A_k$, 곧 $k \notin \kappa(\omega)$일 때이다. 두 경우를 합치면 $\omega \in B_{K,k}$인 것은 정확히 "$k \in K$인 것은 정확히 $k \in \kappa(\omega)$일 때"가 성립할 때이다.

독립의 진술에 의해 $\omega \in C_K$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\omega \in B_{K,k}$일 때이고, 위의 문단에 의해 이것은 정확히 모든 $k \in \{1, \dots, n\}$에서 "$k \in K$인 것은 정확히 $k \in \kappa(\omega)$일 때"가 성립할 때이다. $K$와 $\kappa(\omega)$는 모두 $\{1, \dots, n\}$의 부분집합이므로, [[set|집합]]의 같음에 의해 이것은 정확히 $K = \kappa(\omega)$일 때이다. $K = \kappa(\omega)$로 두면 $\omega \in C_{\kappa(\omega)}$이다. $\omega \in C_K \cap C_L$이면 $K = \kappa(\omega) = L$이므로, $K \ne L$이면 $C_K \cap C_L$은 원소를 갖지 않는다.

**2의 증명.** (i) $K \subseteq \{1, \dots, n\}$이라 하자. 사건의 열 $B_{K,1}, \dots, B_{K,n}$은 독립의 (3)에서 그 $K$로 만든 $B_1, \dots, B_n$과 같으므로 독립의 (4)의 둘째 등식에 의해 $P(C_K) = P(B_{K,1}) \cdots P(B_{K,n})$이다. $\omega \in \Omega$이면 (1)에 의해 $\{\omega\} \subseteq C_{\kappa(\omega)}$이므로 기본 성질의 (1)에 의해 $m(\omega) = P(\{\omega\}) \le P(C_{\kappa(\omega)})$이다.

(ii) 모든 $k$에서 $0 < P(A_k) < 1$이라 하자. $K \subseteq \{1, \dots, n\}$와 $k$에 대하여, $k \notin K$이면 $P(B_{K,k}) = P(A_k) > 0$이고, $k \in K$이면 기본 성질의 (2)에 의해 $P(B_{K,k}) = 1 - P(A_k)$이며 순서의 (3)의 (i)에 의해 이것은 양수이다. (i)과 (나)에 의해 $P(C_K) > 0$이다. 그러면 이산 확률공간의 (2)에 의해 $m(\omega) = 0$이 아닌 $\omega \in C_K$가 있고, $0 \le m(\omega)$이므로 $m(\omega) > 0$, 곧 $\omega \in \Omega_{+}$이다. (1)에 의해 $\kappa(\omega) = K$이다. $K$가 $\{1, \dots, n\}$의 아무 부분집합이었으므로 $\omega \in \Omega_{+}$에 $\kappa(\omega)$를 대응시키는 함수 $\Omega_{+} \to \mathscr{P}(\{1, \dots, n\})$는 [[injective-surjective-bijective|전사]]이다.

$\Omega_{+}$가 유한집합이라 하자. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\mathscr{P}(\{1, \dots, n\})$는 유한집합이고 $|\mathscr{P}(\{1, \dots, n\})| \le |\Omega_{+}|$이다. [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $\{1, \dots, n\}$은 원소를 $n$개 갖고 $|\{1, \dots, n\}| = n$이므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $|\mathscr{P}(\{1, \dots, n\})| = 2^n$이다. 따라서 $|\Omega_{+}| \ge 2^n$이다. $\Omega$가 유한집합이면 $\Omega_{+} \subseteq \Omega$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\Omega_{+}$는 유한집합이고 $|\Omega_{+}| \le |\Omega|$이며, 앞의 것과 [[well-ordering-principle]]의 (Z6)에 의해 $|\Omega| \ge 2^n$이다.

**3의 증명.** (i) $\omega \in \Omega$이고 $n$이 자연수라 하자. 처음 $n$개의 항 $A_1, \dots, A_n$에 위의 기호를 쓴다. (2)의 (i)에 의해 $m(\omega) \le P(C_{\kappa(\omega)}) = P(B_{\kappa(\omega),1}) \cdots P(B_{\kappa(\omega),n})$이다. 각 $k$에서 $P(B_{\kappa(\omega),k})$는 $0$ 이상이고, $k \notin \kappa(\omega)$이면 $P(A_k) \le r$, $k \in \kappa(\omega)$이면 기본 성질의 (2)에 의해 $1 - P(A_k) \le r$이다. (가)와 곱의 (4)에 의해 이 곱은 모든 항이 $r$인 길이 $n$인 열의 곱 $r^n$ 이하이고, 순서의 (1)의 (v)에 의해 $m(\omega) \le r^n$이다.

(ii) $r$가 (i)의 가정을 만족하고 $r < 1$이라 하자. $j = 1$에서 $P(A_1) \le r$, $1 - P(A_1) \le r$이므로 순서의 (2)의 (iii)에 의해 $1 \le r + r = 2r$이고, 따라서 $0 < r$이다(순서의 (10)에 의해 $0 < 2$이고, 순서의 (6)의 (i)에 의해 $0 < 2^{-1}$이며, 순서의 (4)의 (iii)으로 양변에 $2^{-1}$을 곱하면 $2^{-1} \le r$). [[absolute-value|절댓값]]의 정의에 의해 $|r| = r < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $n$번째 항이 $r^n$인 수열은 $0$으로 수렴한다. $\omega \in \Omega$이면 (i)에 의해 모든 자연수 $n$에서 $m(\omega) \le r^n$이므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $m(\omega) \le 0$이고, $0 \le m(\omega)$이므로 순서의 (1)의 (ii)에 의해 $m(\omega) = 0$이다. 그러면 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (5)에 의해 $\sum_{\omega \in \Omega} m(\omega) = 0$인데, 이산 확률공간의 정의에 의해 이 합은 $1$이고 (K4)에 의해 $0 \ne 1$이므로 모순이다.

둘째 문장: 양의 실수 $\delta$가 모든 $j$에서 $\delta \le P(A_j) \le 1 - \delta$를 만족하면, $r = 1 - \delta$는 $P(A_j) \le r$를 만족하고, 순서의 (2)의 (ii)에 의해 $\delta \le P(A_j)$에서 $1 - P(A_j) \le 1 - \delta = r$이다. 순서의 (3)의 (i)에 의해 $0 < \delta$에서 $r = 1 - \delta < 1$이므로 첫 문장에 어긋난다.

**4의 증명.** [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)과 (2)에 의해 $X_1(\Omega)$는 공집합이 아닌 가산집합이고 $\sum_{x \in X_1(\Omega)} m_{X_1}(x) = 1$이다. 모든 $x \in X_1(\Omega)$에서 $m_{X_1}(x) = 0$이면 집합 위의 합의 (5)에 의해 이 합이 $0$이 되어 (K4)에 어긋나므로, $m_{X_1}(x) \ne 0$인 $x \in X_1(\Omega)$가 있다. 이 $x$를 하나 잡고 $p = P(X_1 = x)$로 두면 $0 \le p \le 1$이고 $p \ne 0$이므로 $0 < p$이다.

$p = 1$이면 $c = x$로 두면 된다. $p \ne 1$이라 하고 모순을 이끌자. 이때 $0 < p < 1$이다. [[sequence-of-sets|집합열]]의 정의에 따라 $j$번째 항이 $\{X_j = x\}$인 $\Omega$의 집합열을 $(A_j)$라 하자. 모든 $j$에서 $X_j$와 $X_1$이 같은 분포를 가지므로 같은 분포의 정의에 의해 $P(A_j) = P(X_j = x) = P(X_1 = x) = p$이다. 자연수 $n$에서 $X_1, \dots, X_n$이 서로 독립이므로, [[independent-random-variables|독립인 확률변수]]의 (3)에서 (i)이 (iii)을 준다는 것을 모든 $i$에서 $B_i = \{x\}$로 두고 쓰면 사건의 열 $\{X_1 \in \{x\}\}, \dots, \{X_n \in \{x\}\}$, 곧 $A_1, \dots, A_n$이 서로 독립이다. 이제 $p \le 1 - p$이면 $\delta = p$, 그렇지 않으면 $\delta = 1 - p$로 둔다(순서의 (1)의 (iv)에 의해 둘 중 하나이다). 앞의 경우 $\delta = p > 0$이고 $\delta \le p \le 1 - p = 1 - \delta$이다. 뒤의 경우 순서의 (1)의 (iii)에 의해 $1 - p < p$이므로 $\delta = 1 - p < p$이고, $p < 1$이므로 순서의 (3)의 (i)에 의해 $\delta > 0$이며, $1 - \delta = p$이다. 두 경우 모두 $\delta$는 양의 실수이고 모든 $j$에서 $\delta \le P(A_j) \le 1 - \delta$이므로 (3)의 (ii)에 어긋난다.

따라서 $P(X_1 = c) = 1$인 실수 $c$가 있다. 모든 $j$에서 $X_j$와 $X_1$이 같은 분포를 가지므로 $P(X_j = c) = P(X_1 = c) = 1$이다.
:::

## 예시와 반례

:::example[결과 다섯 개 위의 독립인 두 사건]
$\Omega = \{1, 2, 3, 4, 5\}$이고 $m(1) = m(3) = 1/6$, $m(2) = m(4) = 1/3$, $m(5) = 0$이라 합시다. 값이 $0$ 이상이고 합이 $1$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 이산 확률공간입니다. $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$이면 $P(A_1) = 1/2$, $P(A_2) = 1/3$, $P(A_1 \cap A_2) = P(\{1\}) = 1/6 = P(A_1)\,P(A_2)$이므로 두 사건은 독립이고, [[mutually-independent-events|여러 사건의 독립]]의 (1)에 의해 $A_1, A_2$는 서로 독립입니다. 네 조각은
$$
\begin{aligned}
C_{\emptyset} &= \{1\}, & C_{\{1\}} &= \{3\}, \\
C_{\{2\}} &= \{2\}, & C_{\{1, 2\}} &= \{4, 5\}
\end{aligned}
$$
이고 확률은 차례로 $1/6$, $1/6$, $1/3$, $1/3$입니다. 이것은 (2)의 (i)대로 $\tfrac{1}{2} \cdot \tfrac{1}{3}$, $\tfrac{1}{2} \cdot \tfrac{1}{3}$, $\tfrac{1}{2} \cdot \tfrac{2}{3}$, $\tfrac{1}{2} \cdot \tfrac{2}{3}$입니다. $\Omega_{+} = \{1, 2, 3, 4\}$이어서 $|\Omega_{+}| = 4 = 2^2$이고 (2)의 (ii)의 부등식이 등호입니다. 결과 $5$는 확률이 $0$이어서 $\Omega_{+}$에 들지 않습니다.
:::

:::counterexample[원소가 다섯 개인 균등 확률공간]
(2)의 (ii)는 결과가 $2^n$개 이상이라는 필요조건일 뿐입니다. $\Omega = \{1, 2, 3, 4, 5\}$ 위의 [[uniform-distribution|균등 분포]]에서는 $5 \ge 2^2$이지만 확률이 $0$과 $1$ 사이인 독립인 두 사건이 없습니다. 실제로 사건 $A$, $B$의 원소의 개수를 $a$, $b$, $A \cap B$의 원소의 개수를 $c$라 하면 균등 분포의 (2)에 의해 $P(A) = a/5$, $P(B) = b/5$, $P(A \cap B) = c/5$입니다. $0 < P(A) < 1$, $0 < P(B) < 1$이면 $a$, $b$는 $1, 2, 3, 4$ 가운데 하나이고, 독립이면 $c/5 = ab/25$, 곧 $5c = ab$입니다. $A \cap B \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le c \le a \le 4$이고, $5c$는 $0, 5, 10, 15, 20$ 가운데 하나입니다. 그런데 $a$, $b$가 $1$부터 $4$까지일 때 $ab$는 $1, 2, 3, 4, 6, 8, 9, 12, 16$ 가운데 하나여서 그 어느 것과도 같지 않습니다.
:::

:::counterexample[확률이 1 과 0 인 사건을 번갈아 놓은 열]
(3)의 (ii)에서 확률이 $0$과 $1$에서 한 양수만큼 떨어져 있다는 조건은 뺄 수 없습니다. 아무 이산 확률공간에서 $j$가 홀수이면 $A_j = \Omega$, 짝수이면 $A_j = \emptyset$로 둡시다. 어떤 $n$과 증가하는 번호의 열 $j_1 < \cdots < j_r$($r \ge 1$)을 잡아도, 번호가 모두 홀수이면 교집합은 $\Omega$이고 확률의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 (4)에 의해 $1$이며, 짝수인 번호가 있으면 교집합은 $\emptyset$이고 곱은 그 (5)에 의해 $0$입니다. 그래서 모든 $n$에서 $A_1, \dots, A_n$은 서로 독립입니다. 이 열에서 (3)의 (i)의 가정을 만족하는 $r$는 $1 - P(A_2) = 1 \le r$이어야 하므로 $1$ 이상이고, (i)이 주는 $m(\omega) \le 1$은 늘 참입니다.
:::

## 확인 질문

:::check[원소가 여섯 개인 균등 확률공간에 확률이 $0$과 $1$ 사이인 서로 독립인 사건 세 개가 있을 수 있는가?]
없습니다. 그런 사건 $A_1$, $A_2$, $A_3$이 있으면 (2)의 (ii)에 의해 $|\Omega| \ge 2^3 = 8$이어야 하는데 $|\Omega| = 6$입니다.
:::

:::check[공평한 동전을 세 번 던지는 베르누이 시행의 확률공간에서 $S_1$, $S_2$, $S_3$에 대해 (2)의 (ii)의 부등식은 등호인가?]
등호입니다. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (iii)에 의해 $S_1, S_2, S_3$은 서로 독립이고 확률이 모두 $1/2$입니다. 표본공간은 $\{0, 1\}$의 원소의 길이 $3$인 열 전체이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)에 의해 원소가 $2 \cdot 2 \cdot 2 = 8$개이고, 곱 확률공간과 베르누이 시행의 (5)의 (ii)와 [[power-of-a-real-number]]의 (2)의 (i)에 의해 모든 결과 $\omega$의 확률은 $(1/2)^{k(\omega)}(1/2)^{3 - k(\omega)} = (1/2)^3 = 1/8 > 0$입니다. 그래서 $|\Omega_{+}| = 8 = 2^3$입니다.
:::
