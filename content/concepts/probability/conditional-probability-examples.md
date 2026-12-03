---
title: 조건부 확률의 예
title_en: Examples of Conditional Probability
aliases: [되돌려 넣지 않는 뽑기, sampling without replacement, examples of conditional probability]
kind: proposition
field: probability
msc: ["60A05"]
level: undergrad
summary: 1 부터 10 까지의 균등 확률공간에서 조건을 붙이면 확률이 줄기도 늘기도 한다는 것, 세 공 가운데 둘을 되돌려 넣지 않고 차례로 꺼낼 때 둘째 공의 확률과 조건부 확률, 0 이상인 정수 위의 망원 꼴의 질량에서 꼬리 사건이 주어졌을 때의 조건부 확률을 계산한다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, uniform-distribution, discrete-probability-space-examples, conditional-probability, law-of-total-probability, bayes-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 4.1절 Discrete Conditional Probability, Example 4.1 (p.133), Example 4.4 (p.135); 역사 (p.147–148); 4.1절 연습문제 13 (p.151), 35 (p.155), 62 (p.161); 5.1절 Important Distributions, 소절 Hypergeometric Distribution (p.193)
    checked: original
    note: "(1)은 출처 Example 4.1(p.133)과 Example 4.4(p.135)의 주사위에서 균등 확률공간의 조건부 확률을 원소의 개수의 비로 구하는 것과 같은 발상이고, 표본공간 {1, …, 10} 위의 균등 분포는 출처 연습문제 35(p.155)의 '1 부터 10 까지의 수가 든 상자에서 하나를 뽑는' 것과 같은 대상이다. (2)의 되돌려 넣지 않는 두 번의 뽑기는 출처 연습문제 35 의 둘째 물음(첫 수를 되돌려 넣지 않고 둘째 수를 뽑는 것)과 같은 발상이고, 출처 연습문제 13(p.151)은 카드 두 장을 뽑을 때 둘째 카드가 빨강일 확률을 묻는다((2)의 (i)의 P(R_2) = P(R_1) 과 같은 결론). 빨간 공과 파란 공을 되돌려 넣지 않고 뽑는 설정은 출처 5.1절 초기하분포(p.193)의 것과 같고, 출처 p.148 은 de Moivre 가 되돌려 넣는 뽑기와 되돌려 넣지 않는 뽑기로 곱의 규칙을 설명했다고 적고, 그 앞에서 하위헌스의 문제(흰 공 4 개와 검은 공 8 개에서 차례로 뽑기)를 하위헌스는 되돌려 넣는 뽑기로, Hudde 는 되돌려 넣지 않는 뽑기로 읽어 답이 달랐다는 일화를 든다. 이것은 (2)와 확인 질문 '공을 되돌려 넣고 두 번 꺼내면 첫째 공이 빨강일 때 둘째 공이 빨강일 조건부 확률은?'이 비교하는 두 뽑기 방식과 같은 구별이다. (3)의 확률 질량 함수는 discrete-probability-space-examples 의 (3)의 것이고, '앞의 몇 개에 없었다' 는 조건을 붙인 확률을 묻는 것은 출처 연습문제 62 의 (a)(p.161)의 서랍에서 편지를 찾는 문제(처음 i 개의 서랍에 없을 때 다음 서랍에 있을 조건부 확률)와 같은 발상이다. 확인 질문 '공을 되돌려 넣고 두 번 꺼내면 첫째 공이 빨강일 때 둘째 공이 빨강일 조건부 확률은?'은 출처 연습문제 35 의 되돌려 넣는 경우와 같은 발상이다. 예시 '되돌려 넣지 않는 뽑기를 전확률 공식과 베이즈 정리로 다시 계산'은 출처 연습문제 13 과 같은 결론(둘째 공의 확률이 첫째 공의 확률과 같다)을 (3)의 두 조각의 전확률 공식으로 얻는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(확률 0 인 조각의 경계, 진술 번호로 올린 c_n). 자기 검토에서 쪽 1건, 빠진 겹침 5건, 증명 속 문장에 기대던 인용 1건, 단원 글의 거짓 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간과 원소의 개수 $|A|$는 [[uniform-distribution|균등 분포]]의 것이며, 조건부 확률 $P(E \mid F)$는 [[conditional-probability|조건부 확률]]의 것이다. $\{1, \dots, n\}$은 [[finite-set]]의 것이고, $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$은 [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 것이다.

다음이 성립한다.

1. (균등 확률공간에서 조건을 붙이기) $\Omega = \{1, \dots, 10\}$ 위의 균등 확률공간에서 $E = \{3, 6, 9\}$, $F = \{2, 4, 6, 8, 10\}$, $G = \{1, \dots, 6\}$이라 하자.
   - (i) $P(E) = 3/10$, $P(E \mid F) = 1/5$, $P(E \mid G) = 1/3$이다.
   - (ii) $P(F \mid E) = 1/3$이다.
2. (되돌려 넣지 않고 두 번 꺼내기) $\Omega = \{(i, j) \in \{1, 2, 3\} \times \{1, 2, 3\} : i \ne j\}$라 하고
   $$
   \begin{aligned}
   R_1 &= \{(i, j) \in \Omega : i \in \{1, 2\}\}, \\
   R_2 &= \{(i, j) \in \Omega : j \in \{1, 2\}\}
   \end{aligned}
   $$
   로 두자.
   - (i) $\Omega$는 원소가 $6$개인 유한집합이고, $\Omega$ 위의 균등 확률공간에서 $P(R_1) = P(R_2) = 2/3$, $P(R_1 \cap R_2) = 1/3$이다.
   - (ii) $P(R_2 \mid R_1) = 1/2$이고 $P(R_2 \mid \Omega - R_1) = 1$이다.
   - (iii) $P(R_1 \mid R_2) = 1/2$이다.
3. (꼬리 사건이 주어졌을 때) $0$ 이상인 정수 $n$에서 $m(n) = \dfrac{1}{(n + 1)(n + 2)}$인 이산 확률공간 $(\mathbb{Z}_{\ge 0}, m)$([[discrete-probability-space-examples|이산 확률공간의 예]]의 (3))에서, $0$ 이상인 정수 $k$마다 $T_k = \{n \in \mathbb{Z}_{\ge 0} : k \le n\}$으로 두자. $0$ 이상인 모든 정수 $k$에서
   - (i) $P(T_{k+1} \mid T_k) = \dfrac{k + 1}{k + 2}$이고,
   - (ii) $P(T_{2k+1} \mid T_k) = 1/2$이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, uniform probability spaces and the number of elements $|A|$ are as in the entry on the uniform distribution, and the conditional probability $P(E \mid F)$ is as in the entry on conditional probability. $\{1, \dots, n\}$ is as in the entry on finite sets, and $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ is as in (10) of the entry on sums of nonnegative terms over a set.

The following hold.

1. (Conditioning in a uniform probability space) In the uniform probability space on $\Omega = \{1, \dots, 10\}$, let $E = \{3, 6, 9\}$, $F = \{2, 4, 6, 8, 10\}$, and $G = \{1, \dots, 6\}$.
   - (i) $P(E) = 3/10$, $P(E \mid F) = 1/5$, and $P(E \mid G) = 1/3$.
   - (ii) $P(F \mid E) = 1/3$.
2. (Drawing twice without replacement) Let $\Omega = \{(i, j) \in \{1, 2, 3\} \times \{1, 2, 3\} : i \ne j\}$ and put
   $$
   \begin{aligned}
   R_1 &= \{(i, j) \in \Omega : i \in \{1, 2\}\}, \\
   R_2 &= \{(i, j) \in \Omega : j \in \{1, 2\}\}.
   \end{aligned}
   $$
   - (i) $\Omega$ is a finite set with $6$ elements, and in the uniform probability space on $\Omega$, $P(R_1) = P(R_2) = 2/3$ and $P(R_1 \cap R_2) = 1/3$.
   - (ii) $P(R_2 \mid R_1) = 1/2$ and $P(R_2 \mid \Omega - R_1) = 1$.
   - (iii) $P(R_1 \mid R_2) = 1/2$.
3. (Given a tail event) In the discrete probability space $(\mathbb{Z}_{\ge 0}, m)$ with $m(n) = \dfrac{1}{(n + 1)(n + 2)}$ for integers $n \ge 0$ ((3) of the entry on examples of discrete probability spaces), put $T_k = \{n \in \mathbb{Z}_{\ge 0} : k \le n\}$ for each integer $k \ge 0$. For every integer $k \ge 0$,
   - (i) $P(T_{k+1} \mid T_k) = \dfrac{k + 1}{k + 2}$, and
   - (ii) $P(T_{2k+1} \mid T_k) = 1/2$.
:::

## 직관

(1)은 조건을 붙이면 확률이 줄 수도 늘 수도 있다는 것을 보입니다. $1$부터 $10$까지에서 $3$의 배수는 열 개 가운데 세 개이지만, 짝수 다섯 개 가운데서는 $6$ 하나뿐이고 $6$ 이하의 여섯 개 가운데서는 $3$, $6$ 두 개입니다. 또 "짝수일 때 $3$의 배수일 확률"과 "$3$의 배수일 때 짝수일 확률"은 다른 수입니다.

(2)는 빨간 공 두 개(번호 $1$, $2$)와 파란 공 한 개(번호 $3$)가 든 상자에서 공을 하나 꺼내고, 되돌려 넣지 않고 하나를 더 꺼내는 실험입니다. 순서쌍 $(i, j)$는 첫째로 $i$번 공, 둘째로 $j$번 공을 꺼냈다는 결과이고, $R_1$, $R_2$는 첫째, 둘째 공이 빨강이라는 사건입니다. 첫째 공을 보고 나면 둘째 공의 확률이 바뀌지만, 첫째 공을 보지 않은 채로는 둘째 공이 빨강일 확률이 첫째 공과 같은 $2/3$입니다.

(3)의 질량에서는 이미 $k$ 이상이라는 것을 알 때 한 단계 더 $k + 1$ 이상일 조건부 확률이 $k$가 커질수록 $1$에 가까워집니다. 이미 오래 이어진 것일수록 더 이어지기 쉬운 질량입니다.

## 증명

:::idea
균등 확률공간에서는 [[conditional-probability|조건부 확률]]의 (5)대로 원소의 개수를 세고, (3)에서는 꼬리 사건의 확률 $1/(k + 1)$의 비를 계산한다.
:::

:::proof
[[uniform-distribution]]의 번호를 "균등 분포의 (2)"처럼, [[conditional-probability]]의 번호를 "조건부 확률의 (5)"처럼 쓴다. 원소를 나열한 유한집합의 원소의 개수는, 나열한 원소가 서로 다를 때 나열의 차례로 번호를 붙인 함수가 $\{1, \dots, k\}$에서의 전단사이므로 나열한 개수 $k$이다([[finite-set]], [[number-of-elements-is-unique]]).

**1의 증명.** [[finite-set]]의 (F2)에 의해 $|\Omega| = 10$, $|G| = 6$이고, 나열에 의해 $|E| = 3$, $|F| = 5$이다. $E \cap F = \{6\}$, $E \cap G = \{3, 6\}$이다. 균등 분포의 (2)에 의해 $P(E) = 3/10$, $P(F) = 5/10$, $P(G) = 6/10$이고 모두 양수이다. 조건부 확률의 (5)에 의해 $P(E \mid F) = |E \cap F|/|F| = 1/5$, $P(E \mid G) = 2/6 = 1/3$이고, $F \cap E = \{6\}$이므로 $P(F \mid E) = |F \cap E|/|E| = 1/3$이다.

**2의 증명.** (i) 두 순서쌍은 성분이 차례로 같을 때만 같으므로([[cartesian-product]]), $\{1, 2, 3\} \times \{1, 2, 3\}$의 원소 가운데 두 성분이 다른 것은
$$
\begin{gathered}
(1, 2),\ (1, 3),\ (2, 1), \\
(2, 3),\ (3, 1),\ (3, 2)
\end{gathered}
$$
의 여섯 개이고 서로 다르다. 그래서 $\Omega$는 원소가 $6$개인 유한집합이다. 정의에 의해
$$
\begin{aligned}
R_1 &= \{(1, 2), (1, 3), (2, 1), (2, 3)\}, \\
R_2 &= \{(1, 2), (2, 1), (3, 1), (3, 2)\}
\end{aligned}
$$
이고 $R_1 \cap R_2 = \{(1, 2), (2, 1)\}$이다. 균등 분포의 (2)에 의해 $P(R_1) = P(R_2) = 4/6 = 2/3$, $P(R_1 \cap R_2) = 2/6 = 1/3$이다.

(ii) $R_1$은 공집합이 아니므로 조건부 확률의 (5)에 의해 $P(R_2 \mid R_1) = |R_1 \cap R_2|/|R_1| = 2/4 = 1/2$이다. $\Omega - R_1 = \{(3, 1), (3, 2)\}$는 공집합이 아니고 $R_2$의 부분집합이므로 $P(\Omega - R_1) > 0$이고, 조건부 확률의 (2)에 의해 $P(R_2 \mid \Omega - R_1) = 1$이다.

(iii) 조건부 확률의 (5)에 의해 $P(R_1 \mid R_2) = |R_1 \cap R_2|/|R_2| = 2/4 = 1/2$이다.

**3의 증명.** [[discrete-probability-space-examples|이산 확률공간의 예]]의 (3)에 의해 $0$ 이상인 모든 정수 $j$에서 $P(T_j) = 1/(j + 1)$이고 이것은 양수이다. $0 \le k$이면 $k \le k + 1$이고 $k \le 2k + 1$이므로, $n \ge k + 1$이거나 $n \ge 2k + 1$인 $n$은 $n \ge k$를 만족한다. 그래서 $T_{k+1} \subseteq T_k$, $T_{2k+1} \subseteq T_k$이고 $T_{k+1} \cap T_k = T_{k+1}$, $T_{2k+1} \cap T_k = T_{2k+1}$이다. 조건부 확률의 정의와 실수의 계산([[real-number-arithmetic]])에 의해
$$
\begin{aligned}
P(T_{k+1} \mid T_k) &= \frac{1/(k + 2)}{1/(k + 1)} \\
&= \frac{k + 1}{k + 2}, \\
P(T_{2k+1} \mid T_k) &= \frac{1/(2k + 2)}{1/(k + 1)} \\
&= \frac{k + 1}{2(k + 1)} = \frac{1}{2}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[되돌려 넣지 않는 뽑기를 전확률 공식과 베이즈 정리로 다시 계산]
이 항목의 (2)에서 $0 < P(R_1) = 2/3 < 1$이므로, [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (3)에 이 항목의 (2)의 (ii)를 넣으면
$$
P(R_2) = \tfrac{2}{3} \cdot \tfrac{1}{2} + \tfrac{1}{3} \cdot 1 = \tfrac{2}{3}
$$
이고, 이것은 (2)의 (i)에서 센 값과 같습니다. 곱셈 규칙(그 항목의 (1))으로는 $P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1) = (2/3)(1/2) = 1/3$이고, [[bayes-theorem|베이즈 정리]]의 (1)로는 $P(R_1 \mid R_2) = (1/3)/(2/3) = 1/2$이어서 (2)의 (iii)과 같습니다.
:::

:::counterexample[조건을 여사건으로 바꾼 두 조건부 확률의 합이 1 이 아닌 예]
(2)에서 $P(R_2 \mid R_1) + P(R_2 \mid \Omega - R_1) = 1/2 + 1 = 3/2$입니다. 조건부 확률의 (3)의 (i)에 의해 $P(R_2 \mid R_1) + P(\Omega - R_2 \mid R_1) = 1$이지만, 사건은 그대로 두고 조건을 여사건으로 바꾼 두 조건부 확률의 합은 $1$이 아닐 수 있습니다.
:::

## 확인 질문

:::check[공을 되돌려 넣고 두 번 꺼내면 첫째 공이 빨강일 때 둘째 공이 빨강일 조건부 확률은?]
표본공간은 $\{1, 2, 3\} \times \{1, 2, 3\}$ 전체이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 원소가 $9$개입니다. 첫째 공이 빨강인 사건 $\{1, 2\} \times \{1, 2, 3\}$은 원소가 $6$개, 둘 다 빨강인 사건 $\{1, 2\} \times \{1, 2\}$는 $4$개이므로 균등 확률공간에서 조건부 확률은 $4/6 = 2/3$입니다. 둘째 공이 빨강인 사건 $\{1, 2, 3\} \times \{1, 2\}$의 확률 $6/9 = 2/3$과 같습니다. 되돌려 넣지 않으면 (2)의 (ii)처럼 $1/2$입니다.
:::

:::check[(3)에서 $P(T_4 \mid T_1)$은?]
$T_4 \subseteq T_1$이므로 $P(T_4 \mid T_1) = P(T_4)/P(T_1) = (1/5)/(1/2) = 2/5$입니다.
:::
