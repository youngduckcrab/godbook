---
title: 베이즈 정리
title_en: Bayes' Theorem
aliases: [베이즈 공식, 베이즈 법칙, 사후 확률, Bayes' formula, Bayes' rule, posterior probability]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 두 사건의 확률이 양수이면 E 가 주어졌을 때 F 의 조건부 확률은 F 의 확률과 F 가 주어졌을 때 E 의 조건부 확률의 곱을 E 의 확률로 나눈 것이고, 표본공간을 서로소인 조각(두 조각, 유한 개, 가산 개)으로 나누었을 때 E 가 주어졌을 때 각 조각의 조건부 확률은 그 조각의 몫을 전확률 공식의 합으로 나눈 것임을 증명한다.
requires: [set, set-operations, real-number-arithmetic, order-properties-of-reals, sequence, sum-of-a-series, finite-sum-of-reals, sequence-of-sets, discrete-probability-space, properties-of-probability, conditional-probability, law-of-total-probability]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, Example 4.5 (p.135), 소절 Bayes Probabilities (p.136), 소절 Bayes' Formula 의 식 (4.1)–(4.3)과 Bayes' formula (p.145–146), Example 4.16 (p.146–147), Example 4.17 (p.147); 역사 (p.149–150); 4.1절 연습문제 12 (p.151), 18, 19, 22 (p.152), 26, 27 (p.153), 52 (p.159)
    checked: original
    note: "(3)의 모든 P(A_n) 가 양수인 경우는 출처 p.146 의 Bayes' formula P(H_i|E) = P(H_i)P(E|H_i) / Σ_{k=1}^{m} P(H_k)P(E|H_k) 이다. 출처는 서로소이고 합집합이 Ω 인 사건 H_1, …, H_m 을 '가설'(hypotheses), E 를 '증거'(evidence), P(H_i) 를 사전 확률(prior probabilities), P(H_i|E) 를 사후 확률(posterior probabilities)이라 부르고(p.145), 식 (4.1) P(H_i|E) = P(H_i ∩ E)/P(E), (4.2), (4.3)을 합쳐 이 공식을 얻는다. 출처는 P(H_i) > 0 과 P(E) > 0 을 따로 적지 않는데, (3)과 (4)는 확률이 0 인 조각에 0 을 붙인 law-of-total-probability 의 c_n 으로 P(A_n) > 0 의 가정을 없앴다. (1)은 출처의 식 (4.1)의 분자에 식 (4.2)를 넣은 것이다. (2)는 출처의 공식에서 m = 2 이고 H_2 가 H_1 의 여사건인 경우이고, 출처 Example 4.17(p.147)이 'cancer' 와 'not cancer' 의 두 가설로 이 꼴의 계산을 한다. (4)의 가산 개의 조각은 출처에서 진술로 찾지 못했다(검색어 'Bayes', 'hypothes', 'posterior', 'pairwise disjoint' 로 책 전체를 찾았고, 4.1절의 연습문제 1–63 을 처음부터 읽었다). 출처 Example 4.5(p.135)와 소절 Bayes Probabilities(p.136)는 두 항아리의 나무에서 P(I|B) = 4/9 를 같은 계산과 거꾸로 그린 나무로 구한다. 예시 '세 기계에서 나온 부품'은 출처 연습문제 18(p.152)의 세 질병과 양성 판정, Example 4.16(p.146–147)의 세 질병과 같은 발상(세 가설의 사후 확률)이다. 반례 '드문 성질을 판정하는 검사'는 출처 Example 4.17(p.147)의 암 검사(사전 확률 .001, P(+|cancer) = .99, P(+|not cancer) = .05)와 같은 발상이고, 연습문제 12(p.151)는 같은 예에서 사후 확률이 .5 가 되는 사전 확률을 묻는다. 연습문제 19(p.152)의 포커와 22(p.152)의 두 앞면 동전도 두 가설의 사후 확률을 묻고, 연습문제 52(p.159)는 n 개의 상자에 대한 (3)의 꼴이다. 연습문제 27(p.153)도 예보가 주어졌을 때의 비의 확률에서 비가 왔을 때의 확률을 구하게 하는, 조건을 맞바꾼 확률의 문제이다. 확인 질문 '$P(F) = 1/4$, $P(E \\mid F) = 1/2$, $P(E \\mid \\Omega - F) = 1/6$이면 $P(F \\mid E)$는?'은 연습문제 19, 22 와 같은 꼴(두 가설 가운데 하나의 사후 확률을 (2)로 구한다)이다. 확인 질문 '$P(E \\mid F) = P(F \\mid E)$이고 이 값이 $0$이 아니면 $P(E) = P(F)$인가?'의 첫 단계는 출처 연습문제 26(p.153)의 가정 P(A|B) = P(B|A), P(A ∩ B) > 0 에서 P(A) = P(B) 를 얻는 것과 같다. 역사 절은 출처 p.149–150 의 Historical Remarks 에 따른다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(확률 0 인 조각의 경계, 진술 번호로 올린 c_n). 자기 검토에서 쪽 1건, 빠진 겹침 5건, 증명 속 문장에 기대던 인용 1건, 단원 글의 거짓 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 사건, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. 집합열과 서로소, $\bigcup_{n=1}^{N} A_n$, $\bigcup_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이고, 급수의 합 $\sum_{n=1}^{\infty}$와 실수의 유한 합 $\sum_{n=1}^{N}$은 [[sum-of-a-series]]와 [[finite-sum-of-reals]]의 것이다.

다음이 성립한다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률이고 $E$, $F$는 사건이며 $P(E) > 0$이다.

1. (두 사건) $P(F) > 0$이면
   $$
   P(F \mid E) = \frac{P(F)\,P(E \mid F)}{P(E)}
   $$
   이다.
2. (여사건과 함께) $0 < P(F) < 1$이면 $D = P(F)\,P(E \mid F) + P(\Omega - F)\,P(E \mid \Omega - F)$는 $P(E)$와 같아서 양수이고
   $$
   P(F \mid E) = \frac{P(F)\,P(E \mid F)}{D}
   $$
   이다.
3. (유한 개의 조각) $N$, $(A_n)$, $c_n$이 [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (4)의 것이라 하자. 곧 $A_1, \dots, A_N$은 서로소이고 그 합집합이 $\Omega$이며, $c_n$은 $P(A_n) > 0$이면 $P(A_n)\,P(E \mid A_n)$, $P(A_n) = 0$이면 $0$이다. 그러면 $\sum_{n=1}^{N} c_n = P(E) > 0$이고, $1 \le k \le N$인 모든 정수 $k$에서
   $$
   P(A_k \mid E) = \frac{c_k}{\sum_{n=1}^{N} c_n}
   $$
   이다. 특히 $1 \le n \le N$인 모든 $n$에서 $P(A_n) > 0$이면
   $$
   \begin{aligned}
   &P(A_k \mid E) \\
   &\quad = \frac{P(A_k)\,P(E \mid A_k)}{\sum_{n=1}^{N} P(A_n)\,P(E \mid A_n)}
   \end{aligned}
   $$
   이다.
4. (가산 개의 조각) $(A_n)$이 $\Omega$의 서로소인 집합열이고 $\bigcup_{n=1}^{\infty} A_n = \Omega$이며 $c_n$이 위와 같으면, $n$번째 항이 $c_n$인 수열의 급수는 수렴하고 그 합 $\sum_{n=1}^{\infty} c_n$은 $P(E)$와 같아서 양수이며, 모든 자연수 $k$에서 $P(A_k \mid E) = c_k \big/ \sum_{n=1}^{\infty} c_n$이다.
:::

:::english
Discrete probability spaces, events, and the probability $P$ are as in the entry on discrete probability spaces, and the conditional probability $P(E \mid F)$ is as in the entry on conditional probability. Sequences of sets, pairwise disjointness, $\bigcup_{n=1}^{N} A_n$, and $\bigcup_{n=1}^{\infty} A_n$ are as in the entry on sequences of sets, and sums $\sum_{n=1}^{\infty}$ of series and finite sums $\sum_{n=1}^{N}$ of reals are as in the entries on sums of series and finite sums of reals.

The following hold. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $E$ and $F$ are events, and $P(E) > 0$.

1. (Two events) If $P(F) > 0$, then
   $$
   P(F \mid E) = \frac{P(F)\,P(E \mid F)}{P(E)}.
   $$
2. (With the complement) If $0 < P(F) < 1$, then $D = P(F)\,P(E \mid F) + P(\Omega - F)\,P(E \mid \Omega - F)$ equals $P(E)$ and is therefore positive, and
   $$
   P(F \mid E) = \frac{P(F)\,P(E \mid F)}{D}.
   $$
3. (Finitely many pieces) Let $N$, $(A_n)$, and $c_n$ be as in (4) of the entry on the law of total probability and the multiplication rule; that is, $A_1, \dots, A_N$ are pairwise disjoint with union $\Omega$, and $c_n$ is $P(A_n)\,P(E \mid A_n)$ if $P(A_n) > 0$ and $0$ if $P(A_n) = 0$. Then $\sum_{n=1}^{N} c_n = P(E) > 0$, and for every integer $k$ with $1 \le k \le N$,
   $$
   P(A_k \mid E) = \frac{c_k}{\sum_{n=1}^{N} c_n}.
   $$
   In particular, if $P(A_n) > 0$ for all $n$ with $1 \le n \le N$, then
   $$
   \begin{aligned}
   &P(A_k \mid E) \\
   &\quad = \frac{P(A_k)\,P(E \mid A_k)}{\sum_{n=1}^{N} P(A_n)\,P(E \mid A_n)}.
   \end{aligned}
   $$
4. (Countably many pieces) If $(A_n)$ is a pairwise disjoint sequence of subsets of $\Omega$ with $\bigcup_{n=1}^{\infty} A_n = \Omega$ and $c_n$ is as above, then the series of the sequence with $n$-th term $c_n$ converges, its sum $\sum_{n=1}^{\infty} c_n$ equals $P(E)$ and is therefore positive, and $P(A_k \mid E) = c_k \big/ \sum_{n=1}^{\infty} c_n$ for every natural number $k$.
:::

## 직관

조각 $A_1, \dots, A_N$을 "무엇이 원인인가"에 대한 여러 가설로, $E$를 관찰한 결과로 생각합시다. 가설마다 그 가설이 맞을 확률 $P(A_n)$(사전 확률)과, 그 가설이 맞을 때 결과 $E$가 나올 확률 $P(E \mid A_n)$을 안다면, 결과를 본 뒤 각 가설이 맞을 확률 $P(A_k \mid E)$(사후 확률)를 계산할 수 있다는 것이 베이즈 정리입니다. 아는 것은 "원인에서 결과로"의 확률이고 구하는 것은 "결과에서 원인으로"의 확률입니다.

계산의 뼈대는 간단합니다. $E$와 $A_k$가 함께 일어날 확률 $c_k = P(E \cap A_k)$를 가설마다 구하고, 그것들을 모두 더하면 $P(E)$입니다(전확률 공식). 사후 확률은 $E$의 확률 가운데 $A_k$의 몫이 차지하는 비율입니다. 여러 갈래의 길로 같은 마을에 도착한 사람들 가운데 어느 길로 온 사람의 비율을 구하는 일에 견줄 수 있습니다. 길은 가설에, 마을에 도착한 것은 $E$에, 그 길로 와서 도착한 사람의 비율이 $c_k$에 해당합니다.

결과를 잘 일으키는 가설이라도 사전 확률이 아주 작으면 사후 확률은 작을 수 있습니다. 아래의 반례가 이것을 보여 줍니다.

## 증명

:::idea
조건부 확률의 정의 $P(A \mid E) = P(A \cap E)/P(E)$의 분자를 곱셈 규칙으로, 분모를 전확률 공식으로 바꾼다.
:::

:::proof
[[law-of-total-probability]]의 번호를 "전확률의 (1)"처럼 쓴다. 확률은 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 실수이고, $P(E) > 0$이므로 조건 $E$의 조건부 확률이 정해진다. 교집합에서 $X \cap Y = Y \cap X$인 것은 [[set-operations|교집합]]의 정의에 의한다.

**1의 증명.** 조건부 확률의 정의와 전확률의 (1)의 첫 문장에 의해
$$
\begin{aligned}
P(F \mid E) &= \frac{P(F \cap E)}{P(E)} \\
&= \frac{P(E \cap F)}{P(E)} \\
&= \frac{P(F)\,P(E \mid F)}{P(E)}
\end{aligned}
$$
이다.

**2의 증명.** 전확률의 (3)에 의해 $P(\Omega - F) > 0$이어서 $D$가 정해지고 $D = P(E)$이다. 이것을 (1)의 분모에 넣는다.

**3의 증명.** 전확률의 (4)에 의해 $\sum_{n=1}^{N} c_n = P(E)$이고 모든 $k$에서 $c_k = P(E \cap A_k)$이다. 그래서 조건부 확률의 정의에 의해
$$
P(A_k \mid E) = \frac{P(A_k \cap E)}{P(E)} = \frac{c_k}{\sum_{n=1}^{N} c_n}
$$
이다. 모든 $P(A_n)$이 양수이면 $c_n = P(A_n)\,P(E \mid A_n)$이므로 마지막 식이 된다.

**4의 증명.** 전확률의 (5)에 의해 모든 $k$에서 $c_k = P(E \cap A_k)$이고, 급수는 수렴하며 그 합이 $P(E)$이다. 나머지는 (3)의 증명과 같다.
:::

## 예시와 반례

:::example[세 기계에서 나온 부품]
세 기계가 부품을 각각 전체의 $1/2$, $3/10$, $1/5$만큼 만들고, 기계마다 불량품의 비율이 $1/100$, $2/100$, $3/100$이라 합시다. 이것을 $\Omega = \{1, 2, 3\} \times \{0, 1\}$(첫 성분은 기계, 둘째 성분은 불량이면 $1$) 위에서 $s_1 = 1/2$, $s_2 = 3/10$, $s_3 = 1/5$, $d_1 = 1/100$, $d_2 = 2/100$, $d_3 = 3/100$으로 두고
$$
\begin{aligned}
m(i, 1) &= s_i d_i, \quad \\
m(i, 0) &= s_i (1 - d_i)
\end{aligned}
$$
로 나타냅니다. 값은 $0$ 이상이고 $m(i, 1) + m(i, 0) = s_i$이므로 합은 $s_1 + s_2 + s_3 = 1$입니다. $A_i = \{i\} \times \{0, 1\}$, $E = \{(1, 1), (2, 1), (3, 1)\}$(불량)이라 하면 $P(A_i) = s_i$, $P(E \mid A_i) = s_i d_i / s_i = d_i$이고, $c_i = s_i d_i$는 차례로 $5/1000$, $6/1000$, $6/1000$입니다. (3)에 의해 $P(E) = 17/1000$이고
$$
\begin{gathered}
P(A_1 \mid E) = \tfrac{5}{17}, \quad P(A_2 \mid E) = \tfrac{6}{17}, \\
P(A_3 \mid E) = \tfrac{6}{17}
\end{gathered}
$$
입니다. 가장 적게 만드는 셋째 기계도 불량률이 높아서, 불량품이 나왔을 때 그 기계에서 나왔을 확률은 둘째 기계와 같습니다.
:::

:::counterexample[드문 성질을 판정하는 검사]
전체의 $1/100$이 어떤 성질을 갖고, 검사는 성질이 있으면 $9/10$의 확률로, 없으면 $1/10$의 확률로 양성이라 합시다. $\Omega = \{0, 1\} \times \{0, 1\}$(첫 성분은 성질이 있으면 $1$, 둘째 성분은 양성이면 $1$) 위에
$$
\begin{gathered}
m(1, 1) = \tfrac{9}{1000}, \quad m(1, 0) = \tfrac{1}{1000}, \\
m(0, 1) = \tfrac{99}{1000}, \quad m(0, 0) = \tfrac{891}{1000}
\end{gathered}
$$
을 두면 합이 $1$인 이산 확률공간입니다. $F = \{1\} \times \{0, 1\}$, $E = \{0, 1\} \times \{1\}$이면 $P(F) = 1/100$, $P(E \mid F) = (9/1000)/(1/100) = 9/10$, $P(E \mid \Omega - F) = (99/1000)/(99/100) = 1/10$이고, (2)에 의해
$$
\begin{aligned}
P(F \mid E) &= \frac{9/1000}{9/1000 + 99/1000} \\
&= \frac{1}{12}
\end{aligned}
$$
입니다. $P(E \mid F) = 9/10$이 커도 $P(F \mid E)$는 $1/12$로 작습니다. 두 조건부 확률을 혼동하면 이 차이를 놓칩니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 이 공식과, 증거가 주어졌을 때 가설의 확률을 계산한다는 생각이 Thomas Bayes 의 논문 "An Essay Toward Solving a Problem in the Doctrine of Chances"에서 비롯했다고 적고 있습니다. 그 논문은 Bayes 가 죽은 지 3년 뒤인 1763년에 출판되었다고 적습니다. 또 Maistrov 를 인용해, 지금 베이즈 공식이라 부르는 식은 그 논문에 나오지 않고 Laplace 가 역확률 문제를 연구하면서 이 이름을 붙였다고 적고 있습니다.

## 확인 질문

:::check[$P(F) = 1/4$, $P(E \mid F) = 1/2$, $P(E \mid \Omega - F) = 1/6$이면 $P(F \mid E)$는?]
$D = (1/4)(1/2) + (3/4)(1/6) = 1/8 + 1/8 = 1/4$이므로 (2)에 의해 $P(F \mid E) = (1/8)/(1/4) = 1/2$입니다.
:::

:::check[$P(E \mid F) = P(F \mid E)$이고 이 값이 $0$이 아니면 $P(E) = P(F)$인가?]
그렇습니다. 두 조건부 확률이 정해졌으므로 $P(E) > 0$, $P(F) > 0$이고, (1)에 의해 $P(F \mid E)\,P(E) = P(F)\,P(E \mid F)$입니다. 두 조건부 확률이 같고 $0$이 아니므로 양변을 그 값으로 나누면 $P(E) = P(F)$입니다.
:::
