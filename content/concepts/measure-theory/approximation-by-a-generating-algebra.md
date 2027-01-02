---
title: 생성하는 집합대수로 어림하기
title_en: "Approximation by a Generating Algebra"
aliases: ["대칭차로 어림하기", "집합대수로 가측집합 어림하기", "approximation by an algebra of sets", "approximation in symmetric difference"]
kind: theorem
field: measure-theory
msc: ["28A12", "28A20", "60A10"]
level: grad
summary: "유한 측도에서는 집합대수가 생성한 σ-대수의 모든 원소를 그 집합대수의 원소로 대칭차의 측도가 얼마든지 작게 어림할 수 있다는 것을 증명한다. 적분가능한 함수를 집합대수의 지시함수의 일차결합으로, 커지는 σ-대수의 열에서는 그 가운데 하나에 가측인 단순함수로 L¹에서 어림한다."
requires: [set-algebra-probability, generated-sigma-algebra, sigma-algebra, sequence-of-sets, measure, measure-examples, properties-of-measures, measurable-function, simple-function-approximation, integral-of-nonnegative-measurable-function, integrable-function-for-a-measure, dominated-convergence-theorem-for-integrals, l1-seminorm, indicator-function, finite-sum-of-reals, set-operations]
proof: full
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: "2.1절 Proposition 2.2, Definition 2.3 (p.24), Exercise 2.12 (p.52–53), Exercises 4.21–4.22 (p.115–116)"
    checked: original
    note: "집합대수의 정의와 대칭차를 견주었다. μ(A △ B) 를 거리로 보는 것은 출처의 연습문제 4.21(p.115–116)에, 커지는 σ-대수의 합집합이 집합대수라는 것은 연습문제 2.12(p.52–53)에 있다. 연습문제 4.21 은 이 거리로 만든 공간이 완비라는 것까지 묻는다. 이 항목은 (2)–(4)의 어림을, 어림할 수 있는 집합 전체가 σ-대수라는 것을 직접 보여 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
집합대수는 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 생성한 σ-대수 $\sigma(\mathcal{A})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. $\mathcal{M}$-단순함수는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 것이고, $\mathcal{L}^1(\mu)$와 $\lVert \cdot \rVert_1$은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이다. 아래에서 $(\Omega, \mathcal{M}, \mu)$는 $\mu(\Omega) < \infty$인 측도공간이다.

**대칭차.** $\Omega$의 부분집합 $E$, $A$에 대하여
$$
E \mathbin{\triangle} A = (E - A) \cup (A - E)
$$
를 두 집합의 **대칭차**(symmetric difference)라 한다.

다음이 성립한다.

1. (대칭차와 거리) $E$, $A$, $G$가 $\mathcal{M}$의 원소이면 $\mu(E \mathbin{\triangle} A) = \lVert \chi_E - \chi_A \rVert_1$이다. 따라서 $|\mu(E) - \mu(A)| \le \mu(E \mathbin{\triangle} A)$이고 $\mu(E \mathbin{\triangle} G) \le \mu(E \mathbin{\triangle} A) + \mu(A \mathbin{\triangle} G)$이다.
2. (집합의 어림) $\mathcal{A} \subseteq \mathcal{M}$이 $\Omega$ 위의 집합대수이면, $\sigma(\mathcal{A})$의 모든 원소 $E$와 모든 양의 실수 $\varepsilon$에 대하여 $\mu(E \mathbin{\triangle} A) < \varepsilon$인 $A \in \mathcal{A}$가 있다.
3. (함수의 어림) $\mathcal{A}$가 (2)와 같고, $X : \Omega \to \mathbb{R}$가 $\sigma(\mathcal{A})$-가측이며 $\mu$-적분가능하고 $\varepsilon > 0$이라 하자. 그러면 자연수 $N$과 실수 $c_1, \dots, c_N$, $\mathcal{A}$의 원소 $A_1, \dots, A_N$이 있어
   $$
   \Bigl\lVert X - \sum_{i=1}^{N} c_i\chi_{A_i} \Bigr\rVert_1 < \varepsilon
   $$
   이다.
4. (커지는 σ-대수의 열) $(\mathcal{F}_n)$이 $\Omega$ 위의 σ-대수의 열이고 모든 $n$에서 $\mathcal{F}_n \subseteq \mathcal{F}_{n+1} \subseteq \mathcal{M}$이라 하자. $\bigcup_{n=1}^{\infty} \mathcal{F}_n$은 집합대수이다. 이것이 생성한 σ-대수를 $\mathcal{F}_\infty$라 하자.
   - (i) $E \in \mathcal{F}_\infty$이고 $\varepsilon > 0$이면 자연수 $n$과 $A \in \mathcal{F}_n$이 있어 $\mu(E \mathbin{\triangle} A) < \varepsilon$이다.
   - (ii) $X$가 $\mathcal{F}_\infty$-가측이고 $\mu$-적분가능하며 $\varepsilon > 0$이면 자연수 $n$과 $\mathcal{F}_n$-단순함수 $Y$가 있어 $\lVert X - Y \rVert_1 < \varepsilon$이다.
:::

:::english
Let $(\Omega, \mathcal{M}, \mu)$ be a measure space with $\mu(\Omega) < \infty$. The **symmetric difference** of $E, A \subseteq \Omega$ is $E \mathbin{\triangle} A = (E - A) \cup (A - E)$.

1. If $E, A, G \in \mathcal{M}$, then $\mu(E \mathbin{\triangle} A) = \lVert \chi_E - \chi_A \rVert_1$. Hence $|\mu(E) - \mu(A)| \le \mu(E \mathbin{\triangle} A)$ and $\mu(E \mathbin{\triangle} G) \le \mu(E \mathbin{\triangle} A) + \mu(A \mathbin{\triangle} G)$.
2. If $\mathcal{A} \subseteq \mathcal{M}$ is an algebra of sets on $\Omega$, then for every $E \in \sigma(\mathcal{A})$ and every $\varepsilon > 0$ there is $A \in \mathcal{A}$ with $\mu(E \mathbin{\triangle} A) < \varepsilon$.
3. Let $\mathcal{A}$ be as in (2), let $X : \Omega \to \mathbb{R}$ be $\sigma(\mathcal{A})$-measurable and $\mu$-integrable, and let $\varepsilon > 0$. Then there are a natural number $N$, real numbers $c_1, \dots, c_N$ and $A_1, \dots, A_N \in \mathcal{A}$ with $\bigl\lVert X - \sum_{i=1}^{N} c_i\chi_{A_i} \bigr\rVert_1 < \varepsilon$.
4. Let $(\mathcal{F}_n)$ be a sequence of σ-algebras on $\Omega$ with $\mathcal{F}_n \subseteq \mathcal{F}_{n+1} \subseteq \mathcal{M}$ for all $n$. Then $\bigcup_{n=1}^{\infty} \mathcal{F}_n$ is an algebra of sets; let $\mathcal{F}_\infty$ be the σ-algebra it generates. (i) If $E \in \mathcal{F}_\infty$ and $\varepsilon > 0$, there are $n$ and $A \in \mathcal{F}_n$ with $\mu(E \mathbin{\triangle} A) < \varepsilon$. (ii) If $X$ is $\mathcal{F}_\infty$-measurable and $\mu$-integrable and $\varepsilon > 0$, there are $n$ and an $\mathcal{F}_n$-simple function $Y$ with $\lVert X - Y \rVert_1 < \varepsilon$.
:::

## 직관

집합대수의 원소는 대개 눈에 보이는 집합입니다. 구간 몇 개의 합집합이나, 처음 몇 번의 시행만 보고 일어났는지 알 수 있는 사건이 그렇습니다. 그것이 생성한 σ-대수에는 이런 식으로 그릴 수 없는 집합이 잔뜩 들어 있습니다. 이 정리는 측도가 유한하면 그 낯선 집합도 눈에 보이는 집합과 아주 조금만 다르다고 말합니다.

사진을 점으로 찍어 나타내는 것과 비슷합니다. 점의 크기를 정해 두면 윤곽을 그대로 그릴 수는 없지만, 점을 충분히 잘게 하면 틀린 부분의 넓이를 원하는 만큼 줄일 수 있습니다. 다만 그림이 끝없이 넓은 종이에 퍼져 있으면 이 방법은 통하지 않습니다. 유한 개의 점으로 메울 수 없는 부분이 늘 남기 때문입니다.

(4)는 시간이 흐르며 정보가 쌓이는 경우입니다. 끝까지 다 보아야 답할 수 있는 물음도, 충분히 오래 보면 틀릴 확률이 작은 답을 낼 수 있습니다.

## 증명

:::idea
어림할 수 있는 집합 전체를 모아 σ-대수임을 보인다. 여집합은 대칭차를 바꾸지 않는다. 가산 합집합은 먼저 유한 합집합으로 자르는데, 이때 측도가 유한하다는 가정을 쓴다. 함수는 단순함수로 어림한 뒤 나타나는 집합을 하나씩 바꾼다.
:::

:::hint
$E = \bigcup_{n=1}^{\infty} E_n$이면 $\mu\bigl(E - \bigcup_{n=1}^{N} E_n\bigr)$이 $0$으로 가는가? $N$을 먼저 정한 뒤 $E_1, \dots, E_N$만 어림하라.
:::

:::proof
**(1)** $|\chi_E - \chi_A|$는 $E \mathbin{\triangle} A$의 지시함수이므로 첫 등식이 성립한다. 나머지는 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 (1)의 (vi)과 (iv)이다.

**(2)** $\mathcal{D}$를 $E \in \mathcal{M}$ 가운데 모든 $\varepsilon > 0$에 대하여 $\mu(E \mathbin{\triangle} A) < \varepsilon$인 $A \in \mathcal{A}$가 있는 것 전체라 하자. $E \mathbin{\triangle} E = \emptyset$이므로 $\mathcal{A} \subseteq \mathcal{D}$이고 $\Omega \in \mathcal{D}$이다. $(\Omega - E) \mathbin{\triangle} (\Omega - A) = E \mathbin{\triangle} A$이므로 $\mathcal{D}$는 여집합에 닫혀 있다.

$(E_n)$이 $\mathcal{D}$의 원소로 된 집합열이고 $E = \bigcup_{n=1}^{\infty} E_n$, $\varepsilon > 0$이라 하자. 집합 $E - \bigcup_{n=1}^{N} E_n$은 $N$이 커지면 감소하고 교집합이 $\emptyset$이다. 측도가 유한하므로 [[properties-of-measures|측도의 연속성]]의 (2)에 의해 그 측도가 $\varepsilon/2$보다 작은 $N$이 있다. 이 $N$을 정하고 $1 \le n \le N$마다 $\mu(E_n \mathbin{\triangle} A_n) < \varepsilon/(2N)$인 $A_n \in \mathcal{A}$를 잡아 $A = A_1 \cup \dots \cup A_N$이라 하자. $A \in \mathcal{A}$이고
$$
\begin{aligned}
E \mathbin{\triangle} A \subseteq {}&\Bigl(E - \bigcup_{n=1}^{N} E_n\Bigr) \\
&\cup \bigcup_{n=1}^{N} (E_n \mathbin{\triangle} A_n)
\end{aligned}
$$
이다. 왼쪽의 점이 $E - A$에 있으면 어느 $E_n$($n \le N$)에도 들지 않거나, 어떤 $n \le N$에서 $E_n - A_n$에 든다. $A - E$에 있으면 어떤 $n \le N$에서 $A_n - E_n$에 든다. 따라서 $\mu(E \mathbin{\triangle} A) < \varepsilon$이고 $E \in \mathcal{D}$이다. $\mathcal{D}$는 $\mathcal{A}$를 포함하는 σ-대수이므로 $\sigma(\mathcal{A}) \subseteq \mathcal{D}$이다.

**(3)** $\Omega = \emptyset$이면 자명하므로 $\Omega \ne \emptyset$이라 하자. [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (7)을 $(\Omega, \sigma(\mathcal{A}))$에 쓰면 $\sigma(\mathcal{A})$-단순함수 $r_k^X$는 점마다 $X$로 수렴하고 $|r_k^X| \le |X|$이다. [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)의 (ii)에 의해 $\lVert X - r_k^X \rVert_1 < \varepsilon/2$인 $k$가 있다. 이 단순함수를 표준 표현으로 $\sum_{i=1}^{N} c_i\chi_{E_i}$($E_i \in \sigma(\mathcal{A})$)라 쓰고 $c = 1 + |c_1| + \dots + |c_N|$이라 하자. (2)에 의해 $1 \le i \le N$마다 $\mu(E_i \mathbin{\triangle} A_i) < \varepsilon/(2c)$인 $A_i \in \mathcal{A}$가 있고
$$
\begin{aligned}
&\Bigl\lVert \sum_{i=1}^{N} c_i\chi_{E_i} - \sum_{i=1}^{N} c_i\chi_{A_i} \Bigr\rVert_1 \\
&\quad \le \sum_{i=1}^{N} |c_i|\,\mu(E_i \mathbin{\triangle} A_i) < \frac{\varepsilon}{2}
\end{aligned}
$$
이다. 삼각부등식으로 끝난다.

**(4)** $A \in \mathcal{F}_m$이고 $B \in \mathcal{F}_n$이면 둘 다 번호가 큰 쪽의 σ-대수에 들므로 $A \cup B$도 그렇다. 여집합과 $\Omega$는 분명하므로 합집합은 집합대수이다. (i)은 (2)이다. (ii)에서는 (3)이 주는 $A_1, \dots, A_N$이 유한 개이므로 모두 한 $\mathcal{F}_n$에 들고, $Y = \sum_{i=1}^{N} c_i\chi_{A_i}$는 값이 유한 개인 $\mathcal{F}_n$-가측함수이다.
:::

## 예시와 반례

:::example[자연수의 확률과 유한집합이거나 여집합이 유한한 집합]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$이라 하고, $\mathcal{A}$를 유한집합이거나 여집합이 유한집합인 것 전체라 합시다. $\mathcal{A}$는 집합대수이고 한 점 집합이 모두 들어 있으므로 $\mathscr{P}(\mathbb{N})$을 생성합니다. 짝수 전체 $E$는 $\mathcal{A}$의 원소가 아닙니다. $A = \{2, 4, \dots, 2N\}$으로 어림하면 $E \mathbin{\triangle} A$는 $2N$보다 큰 짝수 전체이고 그 확률은 $\tfrac13 \cdot 4^{-N}$입니다.
:::

:::counterexample[전체의 측도가 무한이면 어림할 수 없는 집합]
같은 집합대수에서 측도를 $\mathbb{N}$의 셈측도로 바꾸어 봅시다. $A$가 유한집합이면 짝수 전체 $E$에서 $E - A$가 무한집합이고, $A$의 여집합이 유한하면 $A - E$가 무한집합입니다. 그래서 $\mathcal{A}$의 모든 원소 $A$에서 $E \mathbin{\triangle} A$의 측도는 $\infty$입니다. 증명에서 $E - \bigcup_{n=1}^{N} E_n$의 측도가 $0$으로 간다는 곳이 깨집니다.
:::

## 확인 질문

:::check[(2)에서 $A \subseteq E$가 되게 $A$를 고를 수 있는가?]
일반적으로는 안 됩니다. $\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$에서 $\mathcal{A}$를 $1$을 원소로 갖는 집합 가운데 여집합이 유한한 것과, $1$을 원소로 갖지 않는 유한집합을 모은 것이라 합시다. 이것은 집합대수이고, $\{1\}$은 이것이 생성한 σ-대수의 원소입니다. $E = \{1\}$에 포함되는 $\mathcal{A}$의 원소는 $\emptyset$뿐이고 $P(E \mathbin{\triangle} \emptyset) = 1/2$입니다. 그러나 $A = \{1\} \cup \{n : n > N\}$으로는 얼마든지 가깝게 어림할 수 있습니다.
:::

:::check[$\mathcal{A}$가 이미 σ-대수이면 (2)는 무엇을 말하는가?]
새로운 것이 없습니다. $\sigma(\mathcal{A}) = \mathcal{A}$이므로 $A = E$로 잡으면 대칭차가 $\emptyset$입니다.
:::
