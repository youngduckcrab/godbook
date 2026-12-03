---
title: 균등 확률공간에서 세기의 예
title_en: Counting in Uniform Probability Spaces
aliases: [순서 있는 표본과 순서 없는 표본, 표본 추출의 모형, 보스–아인슈타인 모형, ordered and unordered samples, sampling models]
kind: proposition
field: probability
msc: ["60C05"]
level: undergrad
summary: 되돌려 넣지 않고 k 개를 뽑는 실험은 순서 있는 표본(단사)과 순서 없는 표본(부분집합)의 두 균등 모형에서 모든 사건에 같은 확률을 주고, 정한 t 개의 원소가 모두 뽑힐 확률은 P(k, t)/P(n, t) 이다. 되돌려 넣고 뽑는 실험에서는 순서 있는 열의 균등 모형과 중복집합의 균등 모형이 서로 다른 확률을 준다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, sum-over-a-finite-set, discrete-probability-space, uniform-distribution, discrete-probability-space-examples, birthday-problem, number-of-functions, counting-by-fibres, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, multiset, number-of-multisets]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.2절 Combinations, 소절 Choosing a Sample Space (p.106–107), Example 3.14 (p.107), 연습문제 22–25 (p.116); 1.2절 Example 1.11 (p.26), Historical Remarks 의 카르다노 문단 (p.30); 6.1절 연습문제 36 (p.255); 1.1절 Simulation of Discrete Probabilities, Example 1.3 (p.4–5); 4.1절 연습문제 35 (p.155)
    checked: original
    note: "출처 3.2절 소절 Choosing a Sample Space(p.106–107)는 같은 실험에 '합리적인' 표본공간이 여럿 있고 그 가운데 균등 분포를 줄 것은 실험(경험)이 정한다고 말하며, Feller 의 보스–아인슈타인 통계와 페르미–디랙 통계를 든다. Example 3.14(p.107)는 동전 두 개를 던질 때 앞면의 개수 {0, 1, 2} 와 순서쌍 네 개의 두 표본공간을 비교한다. 이것은 이 항목의 (2)의 N = 2, k = 2 인 경우이다(중복집합 셋과 함수 넷). 출처 연습문제 22(p.116)는 구별되지 않는 편지 여섯 통을 우편함 세 개에 넣는 방법을 별과 막대로 세고, 연습문제 23 은 구별되지 않는 r 개를 상자 n 개에 넣는 방법이 C(n + r − 1, n − 1) 가지임을 보이라고 한다. (2)의 (iii)의 |M_k| 가 그 수이다. 연습문제 24 는 여행객 20 명을 호텔 10 곳에 '구별되지 않는 대상'처럼 나누는 모형을 가정한다. 연습문제 25 는 승강기의 승객 여섯 명이 층 열 곳에서 내릴 때, 승객을 구별하는 모형과 구별하지 않는 모형(연습문제 23 의 경우)의 두 균등 모형에서 모두 다른 층에서 내릴 확률을 구하라고 한다. 이것은 (2)의 (iii)의 두 값을 N = 10, k = 6 에서 비교하는 문제이다. 출처 1.2절 Historical Remarks(p.30)는 카르다노가 주사위 두 번의 결과를 순서 없는 쌍 21 개가 아니라 순서쌍 36 개로 잡아야 한다는 것을 알았다고 적는다. 출처 1.2절 Example 1.11(p.26)도 주사위 두 개의 표본공간으로 순서쌍 36 개를 잡고, 순서 없는 쌍 전체라는 다른 '합리적인' 선택이 있다며 Example 3.14 를 가리킨다. 예 '주사위 두 개를 던진 결과의 두 모형'의 36 과 21 이 그 두 수이다. 출처 6.1절 연습문제 36(p.255)은 노란 공 c 개와 초록 공 d 개에서 k 개를 되돌려 넣지 않고 뽑을 때 노란 공의 개수의 기댓값을 묻고 공마다의 확률변수의 합으로 쓰라고 힌트를 주는데, 공 하나가 뽑힐 확률이 (3)의 k/n 이다. (1)의 대응 ρ 와 그 섬유의 크기는 조합과 순열 항목의 (1)의 것이다. 반례 '되돌려 넣고 세 번 뽑을 때 정한 원소가 한 번 이상 나올 확률'이 여사건으로 1 − 9³/10³ 을 구하는 것은 출처 1.1절(p.4–5)이 드 메레의 첫째 내기의 확률을 1 − (5/6)^4 로 구하는 것과 같은 발상이다. 출처 4.1절 연습문제 35(p.155)는 1 부터 10 까지의 수가 든 상자에서 되돌려 넣고 두 번 뽑는 경우와 되돌려 넣지 않고 두 번 뽑는 경우를 비교하게 하는데, 그 반례가 (3)의 되돌려 넣지 않는 뽑기와 비교하는 두 뽑기 방식과 같은 구별이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(생일 문제 p₂₂, p₂₃ 재계산, Grinstead–Snell p.106 의 'first n terms' 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 단사 전체의 집합 $\operatorname{Inj}(A, B)$와 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이다(순열의 수는 두 정수를 받으므로 사건 하나를 받는 확률과 구별된다). 이항계수 $C(n, k)$와 원소가 $k$개인 부분집합 전체의 집합 $\mathscr{P}_k(A)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]가 쓰는 것이고, 대응 $\rho$는 [[combinations-and-permutations|조합과 순열]]의 (1)의 (i)의 것이다. 중복집합, 그 크기와 함수 $c_S$는 [[multiset|중복집합]]의 것이다. 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 본다.

다음이 성립한다.

1. (되돌려 넣지 않고 뽑기의 두 모형) $n$, $k$가 $0 \le k \le n$인 정수이고 $A$가 원소를 $n$개 갖는 집합이라 하자. $I = \operatorname{Inj}(\{1, \dots, k\}, A)$ 위의 균등 확률공간의 확률을 $P_{\mathrm{ord}}$, $\mathscr{P}_k(A)$ 위의 균등 확률공간의 확률을 $P_{\mathrm{set}}$로 쓴다. 그러면 모든 $\mathscr{F} \subseteq \mathscr{P}_k(A)$에서
   $$
   P_{\mathrm{ord}}\bigl(\rho^{-1}(\mathscr{F})\bigr) = P_{\mathrm{set}}(\mathscr{F})
   $$
   이다.
2. (되돌려 넣고 뽑기의 두 모형) $N$은 자연수이고 $B$는 원소를 $N$개 갖는 집합이며, $k$는 $0$ 이상인 정수이고, $\Omega_k$, $P_k$, $E_k$, $p_k$는 [[birthday-problem|생일 문제]]의 것이다. $B$ 위의 중복집합 가운데 크기가 $k$인 것 전체의 집합을 $M_k$로, 그 가운데 값이 모두 $0$이나 $1$인 것 전체를 $V_k$로 쓴다.
   - (i) $g \in \Omega_k$마다 $b \in B$에서의 값이 $|g^{-1}(\{b\})|$인 함수 $\theta(g) : B \to \mathbb{Z}_{\ge 0}$은 $M_k$의 원소이다.
   - (ii) $S \in \mathscr{P}_k(B)$이면 $\theta$의 $c_S$ 위의 섬유는 원소를 $P(k, k)$개 갖는다. $k \ge 1$이고 $b \in B$이며 $m \in M_k$가 $m(b) = k$이고 $b$가 아닌 곳에서 $0$이면, $\theta$의 $m$ 위의 섬유는 값이 모두 $b$인 함수 하나만을 원소로 갖는다.
   - (iii) $M_k$는 원소를 $C(k + N - 1, N - 1)$개 갖는 유한집합이고 $V_k$는 원소를 $C(N, k)$개 갖는다. $g \in \Omega_k$에서 $\theta(g) \in V_k$인 것은 정확히 $g$가 단사일 때이다. $M_k$ 위의 균등 확률공간의 확률을 $P'_k$로 쓰면
     $$
     \begin{aligned}
     &p_k = \frac{P(N, k)}{N^k}, \\
     &P'_k(V_k) \\
     &\quad = \frac{C(N, k)}{C(k + N - 1, N - 1)}
     \end{aligned}
     $$
     이다.
   - (iv) $k = 2$이면 $p_2 = (N - 1)/N$이고 $P'_2(V_2) = (N - 1)/(N + 1)$이다. 따라서 $N \ge 2$이면 $p_2 \ne P'_2(V_2)$이다.
3. (정한 원소가 모두 뽑힐 확률) (1)의 기호에서 $T \subseteq A$이고 $t = |T|$이면
   $$
   \begin{aligned}
   &P_{\mathrm{set}}(\{S \in \mathscr{P}_k(A) : T \subseteq S\}) \\
   &\quad = \frac{P(k, t)}{P(n, t)}
   \end{aligned}
   $$
   이다. 특히 $n \ge 1$이고 $a \in A$이면 $a \in S$일 확률은 $k/n$이고, $n \ge 2$이고 $a$, $a'$이 $A$의 서로 다른 원소이면 둘 다 $S$에 속할 확률은 $\dfrac{k(k - 1)}{n(n - 1)}$이다. (1)에 의해 $P_{\mathrm{ord}}$에서 $T \subseteq g(\{1, \dots, k\})$일 확률도 같다.

기호 $I$, $P_{\mathrm{ord}}$, $P_{\mathrm{set}}$, $M_k$, $V_k$, $\theta$, $P'_k$는 이 항목 안에서 쓰는 이름이다.
:::

:::english
Discrete probability spaces and probabilities are as in the entry on discrete probability spaces, and uniform probability spaces as in the entry on the uniform distribution. The set $B^A$ of all functions is as in the entry on the number of functions, and the set $\operatorname{Inj}(A, B)$ of all injections and the number of permutations $P(n, k)$ are as in the entry on the number of injections (the number of permutations takes two integers, so it is distinguished from a probability, which takes one event). The binomial coefficient $C(n, k)$ and the set $\mathscr{P}_k(A)$ of all subsets with $k$ elements are as used in the entry on the number of subsets of a given size, and the map $\rho$ is that of (1)(i) of the entry on combinations and permutations. Multisets, their size, and the function $c_S$ are as in the entry on multisets. Integers are regarded as real numbers by (K7).

The following hold.

1. (Two models for drawing without replacement) Let $n$, $k$ be integers with $0 \le k \le n$ and let $A$ be a set with $n$ elements. Write $P_{\mathrm{ord}}$ for the probability of the uniform probability space on $I = \operatorname{Inj}(\{1, \dots, k\}, A)$, and $P_{\mathrm{set}}$ for that of the uniform probability space on $\mathscr{P}_k(A)$. Then for every $\mathscr{F} \subseteq \mathscr{P}_k(A)$,
   $$
   P_{\mathrm{ord}}\bigl(\rho^{-1}(\mathscr{F})\bigr) = P_{\mathrm{set}}(\mathscr{F}).
   $$
2. (Two models for drawing with replacement) Let $N$ be a natural number, $B$ a set with $N$ elements, $k$ an integer $\ge 0$, and let $\Omega_k$, $P_k$, $E_k$, $p_k$ be as in the entry on the birthday problem. Write $M_k$ for the set of all multisets on $B$ of size $k$, and $V_k$ for the set of those whose values are all $0$ or $1$.
   - (i) For each $g \in \Omega_k$, the function $\theta(g) : B \to \mathbb{Z}_{\ge 0}$ whose value at $b \in B$ is $|g^{-1}(\{b\})|$ is an element of $M_k$.
   - (ii) If $S \in \mathscr{P}_k(B)$, then the fibre of $\theta$ over $c_S$ has $P(k, k)$ elements. If $k \ge 1$, $b \in B$, and $m \in M_k$ has $m(b) = k$ and is $0$ away from $b$, then the fibre of $\theta$ over $m$ has exactly one element, the function whose values are all $b$.
   - (iii) $M_k$ is a finite set with $C(k + N - 1, N - 1)$ elements, and $V_k$ has $C(N, k)$ elements. For $g \in \Omega_k$, $\theta(g) \in V_k$ exactly when $g$ is injective. Writing $P'_k$ for the probability of the uniform probability space on $M_k$,
     $$
     \begin{aligned}
     &p_k = \frac{P(N, k)}{N^k}, \\
     &P'_k(V_k) \\
     &\quad = \frac{C(N, k)}{C(k + N - 1, N - 1)}.
     \end{aligned}
     $$
   - (iv) If $k = 2$, then $p_2 = (N - 1)/N$ and $P'_2(V_2) = (N - 1)/(N + 1)$. Hence $p_2 \ne P'_2(V_2)$ if $N \ge 2$.
3. (The probability that given elements are all drawn) In the notation of (1), if $T \subseteq A$ and $t = |T|$, then
   $$
   \begin{aligned}
   &P_{\mathrm{set}}(\{S \in \mathscr{P}_k(A) : T \subseteq S\}) \\
   &\quad = \frac{P(k, t)}{P(n, t)}.
   \end{aligned}
   $$
   In particular, if $n \ge 1$ and $a \in A$, the probability that $a \in S$ is $k/n$, and if $n \ge 2$ and $a$, $a'$ are distinct elements of $A$, the probability that both lie in $S$ is $\dfrac{k(k - 1)}{n(n - 1)}$. By (1), the probability under $P_{\mathrm{ord}}$ that $T \subseteq g(\{1, \dots, k\})$ is the same.

The symbols $I$, $P_{\mathrm{ord}}$, $P_{\mathrm{set}}$, $M_k$, $V_k$, $\theta$, $P'_k$ are names used only in this entry.
:::

## 직관

$n$개 가운데 $k$개를 되돌려 넣지 않고 뽑을 때, 뽑힌 차례를 적으면 결과는 단사 $g$이고 차례를 버리면 결과는 부분집합 $g(\{1, \dots, k\})$입니다. 부분집합 하나마다 그것을 상으로 갖는 단사가 똑같이 $P(k, k)$개씩 있으므로, 차례를 적은 모형에서 균등하게 뽑으면 차례를 버린 결과도 균등합니다. 그래서 (1)처럼 두 모형이 같은 확률을 주고, 편한 쪽에서 세면 됩니다.

되돌려 넣고 뽑을 때는 사정이 다릅니다. 차례를 적은 결과는 함수 $g \in B^{\{1, \dots, k\}}$이고, 차례를 버리면 "원소마다 몇 번 나왔는가"를 적은 중복집합 $\theta(g)$가 남습니다. 그런데 중복집합 하나 위에 있는 열의 개수가 같지 않을 수 있습니다. 모두 다른 원소가 나온 중복집합 위에는 열이 $P(k, k)$개 있고, 한 원소만 $k$번 나온 중복집합 위에는 열이 하나뿐입니다((2)의 (ii)). $2 \le k \le N$이면 $P(k, k) \ge 2$이어서 두 수가 다르고, 이때 열 위의 균등 분포는 중복집합 위의 균등 분포로 옮겨지지 않습니다. 두 번 뽑는 경우에 두 모형이 같은 사건에 다른 확률을 준다는 것을 (2)의 (iv)가 계산합니다. 동전을 세 번 던져 앞면의 개수만 적는 [[uniform-distribution|균등 분포]]의 반례 '같은 실험의 다른 표본공간에 균등 분포를 주면 확률이 달라질 수 있다'와 [[discrete-probability-space-examples|이산 확률공간의 예]]의 (4)가 $N = 2$, $k = 3$인 경우입니다. 어느 모형이 실험에 맞는지는 수학이 정하지 않습니다. 이 항목은 두 모형이 서로 다른 수를 준다는 것만 보입니다.

(3)은 "정한 원소가 뽑힐 확률"이 $k/n$이라는, 뽑는 비율과 같은 값을 줍니다. 두 원소가 함께 뽑힐 확률은 $\frac{k}{n} \cdot \frac{k - 1}{n - 1}$이고, $0 < k < n$이면 이것은 $(k/n)^2$보다 작습니다.

## 증명

:::idea
(1)과 (3)은 섬유의 크기가 모두 같은 함수로 세고, 확률을 원소의 개수의 비로 바꾼다. (2)는 열을 중복집합으로 보내는 함수 $\theta$의 섬유 두 종류를 세고, 이미 아는 개수 공식을 넣는다.
:::

:::hint
(3)에서 $S$에 $S - T$를 대응시키면 $T$를 품는 $k$-부분집합과 $A - T$의 $(k - t)$-부분집합이 일대일로 대응한다.
:::

:::proof
[[number-of-injections|단사의 개수와 순열의 수]]의 번호를 "순열의 (5)"처럼, [[combinations-and-permutations|조합과 순열]]의 번호를 "조합의 (1)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼 쓴다. 균등 확률공간에서 사건의 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 원소의 개수의 비이다.

**1의 증명.** 순열의 (7)에 의해 $|I| = P(n, k)$이고, 순열의 (3)에 의해 $P(n, k) \ge 1$이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|\mathscr{P}_k(A)| = C(n, k)$이고, 조합의 (1)의 (ii)에서 $C(n, k)\, P(k, k) = P(n, k) \ge 1$이므로 $C(n, k) \ge 1$이다. 따라서 두 균등 확률공간이 있다. $\mathscr{F}$는 유한집합 $\mathscr{P}_k(A)$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. $\rho$를 $\rho^{-1}(\mathscr{F})$로 제한한 함수 $\rho^{-1}(\mathscr{F}) \to \mathscr{F}$의 $S \in \mathscr{F}$ 위의 섬유는 $\rho$의 $S$ 위의 섬유와 같고, 조합의 (1)의 (i)에 의해 원소를 $P(k, k)$개 갖는다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|\rho^{-1}(\mathscr{F})| = |\mathscr{F}|\, P(k, k)$이고, 따라서
$$
\begin{aligned}
P_{\mathrm{ord}}\bigl(\rho^{-1}(\mathscr{F})\bigr) &= \frac{|\mathscr{F}|\, P(k, k)}{P(n, k)} \\
&= \frac{|\mathscr{F}|\, P(k, k)}{C(n, k)\, P(k, k)} \\
&= P_{\mathrm{set}}(\mathscr{F})
\end{aligned}
$$
이다. 마지막 등식에서 $P(k, k) \ge 1$(순열의 (3))로 약분했다.

**2의 증명.** (i) [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]와 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해, 유한집합 $\{1, \dots, k\}$에서 유한집합 $B$로의 함수 $g$의 섬유 $g^{-1}(\{b\})$는 유한집합이고 $\sum_{b \in B} |g^{-1}(\{b\})| = k$이다. 곧 $\theta(g)$는 $B$ 위의 중복집합이고 그 크기는 $k$이다.

(ii) $\theta(g) = c_S$인 것은 정확히 $S$의 원소마다 그 섬유가 원소를 하나 갖고 $S$ 밖의 원소마다 섬유가 비어 있을 때, 곧 $g$가 단사이고 $g(\{1, \dots, k\}) = S$일 때이다. 따라서 $\theta$의 $c_S$ 위의 섬유는 $\rho$의 $S$ 위의 섬유($B$를 $A$로 본 조합의 (1)의 (i))와 같고, 원소를 $P(k, k)$개 갖는다. 다음으로 $m(b) = k$이고 다른 곳에서 $0$이면, $\theta(g) = m$인 것은 정확히 $g^{-1}(\{b\})$가 원소를 $k$개 갖는, 곧 $\{1, \dots, k\}$와 같을 때([[subset-of-finite-set|유한집합의 부분집합]]의 (2))이다. 그런 $g$는 값이 모두 $b$인 함수 하나뿐이다.

(iii) $N \ge 1$이므로 [[number-of-multisets|중복집합의 개수]]의 (3)에 의해 $|M_k| = C(k + N - 1, N - 1)$이다. [[multiset|중복집합]]의 (1)에 의해 $S$에 $c_S$를 대응시키는 함수는 $\mathscr{P}(B)$에서 값이 모두 $0$이나 $1$인 중복집합 전체로의 전단사이고 원소가 $j$개인 부분집합을 크기가 $j$인 것으로 보내므로, $\mathscr{P}_k(B)$에서 $V_k$로의 전단사가 된다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 [[finite-set]]의 (F4)에 의해 $|V_k| = C(N, k)$이다. $\theta(g) \in V_k$이면 $\theta(g) = c_S$인 $S$가 있고 (ii)의 첫 부분의 논의에 의해 $g$는 단사이다. 거꾸로 $g$가 단사이면 모든 섬유가 원소를 많아야 하나 가지므로 $\theta(g)$의 값은 $0$이나 $1$이다. $p_k$의 식은 [[birthday-problem|생일 문제]]의 (2)의 (i)이고, $P'_k(V_k)$의 식은 [[uniform-distribution|균등 분포]]의 (2)이다. $B$의 원소 $b$를 하나 잡으면 $b$에서 $k$, 다른 곳에서 $0$인 중복집합이 $M_k$에 있으므로 $C(k + N - 1, N - 1) = |M_k| \ge 1$이어서 $M_k$ 위의 균등 확률공간이 있다.

(iv) [[birthday-problem|생일 문제]]의 (2)의 (i)과 순열의 (1)에 의해 $p_2 = N(N - 1)/N^2 = (N - 1)/N$이다. 조합의 (2)에 의해 $2\, C(N, 2) = P(N, 2) = N(N - 1)$이다. 조합의 (3)을 $n = N + 1$, $k = N - 1$에 쓰면
$$
\begin{aligned}
&C(N + 1, N - 1)\, P(N - 1, N - 1) \\
&\quad \cdot P(2, 2) = P(N + 1, N + 1)
\end{aligned}
$$
이고, 순열의 (5)의 (ii)와 (1)에 의해 $P(N + 1, N + 1) = P(N + 1, 2)\, P(N - 1, N - 1) = (N + 1)N\, P(N - 1, N - 1)$이다. $P(2, 2) = 2$(순열의 (1))이고 $P(N - 1, N - 1) \ge 1$(순열의 (3))이므로 $2\, C(N + 1, N - 1) = (N + 1)N$이다. 따라서
$$
P'_2(V_2) = \frac{N(N - 1)/2}{(N + 1)N/2} = \frac{N - 1}{N + 1}
$$
이다. $N \ge 2$이면 $N - 1 \ne 0$이고 $N \ne N + 1$이므로 두 값이 다르다.

**3의 증명.** $\mathscr{G} = \{S \in \mathscr{P}_k(A) : T \subseteq S\}$로 둔다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $t \le n$이므로 순열의 (3)에 의해 $P(n, t) \ge 1$이다.

$t > k$이면, $T \subseteq S$인 $S \in \mathscr{P}_k(A)$가 있다고 할 때 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $t \le k$이어야 하므로 그런 $S$는 없고 $\mathscr{G} = \emptyset$이고, 순열의 (3)에 의해 $P(k, t) = 0$이어서 두 쪽이 모두 $0$이다.

$t \le k$라 하자. $T \cap (A - T) = \emptyset$이고 $T \cup (A - T) = A$이므로 합의 (5)의 (i)에 의해 $|A - T| = n - t$이다. 같은 이유로 $S \in \mathscr{G}$이면 $|S - T| = k - t$이고, $R \in \mathscr{P}_{k-t}(A - T)$이면 $R \cap T = \emptyset$이어서 $|R \cup T| = k$이다. $S \in \mathscr{G}$에 $S - T$를, $R$에 $R \cup T$를 대응시키는 두 함수는 서로의 역함수이므로 $\mathscr{G}$와 $\mathscr{P}_{k-t}(A - T)$ 사이의 전단사이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 [[finite-set]]의 (F4)에 의해 $|\mathscr{G}| = C(n - t, k - t)$이다.

이제 순열의 (5)의 (ii)를 세 번 쓰면
$$
\begin{aligned}
&P(n, t)\, P(n - t, n - t) \\
&\quad = P(n, n), \\
&P(n, k)\, P(n - k, n - k) \\
&\quad = P(n, n), \\
&P(n - t, k - t)\, P(n - k, n - k) \\
&\quad = P(n - t, n - t)
\end{aligned}
$$
이므로 $P(n, t)\, P(n - t, k - t)\, P(n - k, n - k) = P(n, k)\, P(n - k, n - k)$이고, $P(n - k, n - k) \ge 1$로 약분하면 $P(n, k) = P(n, t)\, P(n - t, k - t)$이다. 같은 계산을 $n = k$로 하면 $P(k, k) = P(k, t)\, P(k - t, k - t)$이다. 조합의 (1)의 (ii)에 의해 $C(n - t, k - t)\, P(k - t, k - t) = P(n - t, k - t)$이고 $C(n, k)\, P(k, k) = P(n, k)$이므로
$$
\begin{aligned}
&P_{\mathrm{set}}(\mathscr{G}) = \frac{C(n - t, k - t)}{C(n, k)} \\
&\quad = \frac{P(n - t, k - t)}{P(k - t, k - t)} \\
&\qquad \cdot \frac{P(k, t)\, P(k - t, k - t)}{P(n, t)\, P(n - t, k - t)} \\
&\quad = \frac{P(k, t)}{P(n, t)}
\end{aligned}
$$
이다(순열의 (3)에 의해 분모의 순열의 수는 모두 $1$ 이상이다). $t = 1$, $t = 2$이면 순열의 (1)에 의해 $P(k, 1) = k$, $P(n, 1) = n$, $P(k, 2) = k(k - 1)$, $P(n, 2) = n(n - 1)$이다. 마지막 문장은 $\{g \in I : T \subseteq g(\{1, \dots, k\})\} = \rho^{-1}(\mathscr{G})$이므로 (1)이다.
:::

## 예시와 반례

:::example[주사위 두 개를 던진 결과의 두 모형]
$N = 6$, $k = 2$이면 순서 있는 모형 $\Omega_2$는 결과가 $6^2 = 36$개이고, 중복집합의 모형 $M_2$는 결과가 $C(7, 5) = 21$개입니다. 두 눈이 다를 확률은 (2)의 (iv)에 의해 순서 있는 모형에서 $5/6$, 중복집합의 모형에서 $5/7$입니다. 중복집합의 모형에서 "두 눈이 다르다"는 $V_2$의 원소 $C(6, 2) = 15$개이고 "두 눈이 같다"는 $6$개여서 $15/21 = 5/7$입니다. 순서 있는 모형에서는 "두 눈이 같다"가 결과 $6$개, "두 눈이 다르다"가 $30$개입니다. (2)의 (ii)대로, 서로 다른 두 눈의 중복집합 하나 위에는 순서쌍이 $2$개 있고 같은 두 눈의 중복집합 위에는 하나 있습니다.
:::

:::example[열 명 가운데 세 명을 뽑을 때 정한 두 사람이 모두 뽑힐 확률]
$n = 10$, $k = 3$, $t = 2$이면 (3)에 의해 확률은
$$
\frac{P(3, 2)}{P(10, 2)} = \frac{6}{90} = \frac{1}{15}
$$
입니다. 부분집합을 직접 세면, 두 사람을 품는 세 명의 모임은 나머지 여덟 명 가운데 한 명을 고르는 $8$가지이고 모임 전체는 $C(10, 3) = 120$가지이므로 $8/120 = 1/15$입니다. 정한 한 사람이 뽑힐 확률 $3/10$의 제곱 $9/100$과는 다릅니다.
:::

:::counterexample[되돌려 넣고 세 번 뽑을 때 정한 원소가 한 번 이상 나올 확률]
(3)의 $k/n$은 되돌려 넣지 않고 뽑을 때의 값입니다. 원소가 $10$개인 집합 $B$에서 되돌려 넣고 세 번 뽑는 순서 있는 모형 $\Omega_3 = B^{\{1, 2, 3\}}$에서, 정한 $b$가 한 번도 나오지 않는 열은 $(B - \{b\})^{\{1, 2, 3\}}$의 원소이고 [[birthday-problem|생일 문제]]의 (1)에 의해 $9^3 = 729$개입니다. 따라서 $b$가 한 번 이상 나올 확률은 $1 - 729/1000 = 271/1000$이고, $3/10 = 300/1000$보다 작습니다. 같은 원소가 두 번 나오는 열이 있어 뽑는 횟수 $3$을 $b$가 차지할 몫으로 그대로 나눌 수 없습니다.
:::

## 확인 질문

:::check[$A = \{1, 2, 3, 4\}$에서 두 개를 되돌려 넣지 않고 뽑을 때 둘 다 짝수일 확률은?]
$T = \{2, 4\}$, $n = 4$, $k = t = 2$이므로 (3)에 의해 $P(2, 2)/P(4, 2) = 2/12 = 1/6$입니다. 부분집합 모형에서는 $C(4, 2) = 6$개 가운데 $\{2, 4\}$ 하나이고, 단사 모형에서는 $12$개 가운데 $(2, 4)$와 $(4, 2)$의 둘이어서 같은 값입니다.
:::

:::check[(2)의 두 모형은 $k = 1$이면 같은 확률을 주는가?]
그렇습니다. 크기가 $1$인 중복집합은 $c_{\{b\}}$($b \in B$) 꼴이고, (2)의 (ii)에 의해 그 위의 섬유는 원소를 $P(1, 1) = 1$개 가지므로 $\theta$는 $\Omega_1$에서 $M_1$로의 전단사입니다. 따라서 $\Omega_1$의 사건과 그 상은 원소의 개수가 같고 $|\Omega_1| = |M_1| = N$이어서 확률이 같습니다. $k = 2$이고 $N \ge 2$이면 (2)의 (iv)처럼 두 모형이 갈라집니다.
:::
