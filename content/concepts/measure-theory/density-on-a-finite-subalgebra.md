---
title: 유한 부분집합족에 대한 밀도와 에너지
title_en: "Density on a Finite Family of Events and Its Energy"
aliases: ["유한 σ-대수 위의 밀도", "밀도의 에너지", "사건의 유한열의 원자", "density on a finite sigma-algebra", "energy of a finite family"]
kind: theorem
field: measure-theory
msc: ["28A15", "60A10", "60B99"]
level: grad
summary: "확률보다 크지 않은 측도를 사건 몇 개가 나누는 조각마다 확률로 나누어 밀도를 만들고, 그 밀도의 제곱의 기댓값을 에너지라 한다. 사건을 더하면 두 밀도의 차의 제곱의 기댓값이 에너지가 늘어난 양과 같다는 것, 더 큰 σ-대수에 밀도가 있으면 그 제곱의 기댓값이 에너지를 위에서 막는다는 것을 증명한다."
requires: [probability-space, independence-of-sigma-algebras, generated-sigma-algebra, measure, simple-function-approximation, linearity-of-the-measure-integral, markov-inequality-and-null-integral, bounded-convergence-theorem-for-finite-measures, number-of-functions]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Kernel/Disintegration/Density.lean:57–67, 100–102"
    checked: original
    note: "라이브러리는 핵 두 개의 밀도를 만들면서 유한 분할의 조각마다 두 측도의 비를 값으로 하는 함수 densityProcess 를 쓴다. 이 항목의 h_F 는 핵이 아니라 측도 하나에 대한 같은 비이고, 확률이 0 인 조각에서는 0 으로 정한다. 라이브러리는 이 함수열의 수렴을 마팅게일 수렴 정리에서 얻는다. 이 항목의 (3)은 그 정리를 쓰지 않고 제곱의 기댓값을 견준다."
  - ref: sandoval-romero-measure-and-integration
    loc: "2.6절 Exercise 2.9 (p.52)"
    checked: original
    note: "집합 N개와 그 여집합을 하나씩 골라 만든 교집합으로 집합대수를 적고, 원소가 많아야 2^{2^N} 개임을 보이라는 문제이다. 이 항목의 (1)의 원자가 그 교집합 가운데 공집합이 아닌 것이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2.2절 (2.1), Remark 2.4, Definition 2.5, Remark 2.6 (p.81)"
    checked: original
    note: "값이 가산 개인 확률변수가 주어졌을 때의 조건부 기댓값을, 확률이 양수인 값에서는 그 조각 위의 평균으로, 확률이 0 인 값에서는 약속으로 0 으로 정한다. h_F 도 조각마다 비를 값으로 하고 확률이 0 인 원자에서 0 으로 정한다. 첫째 확인 질문은 출처 Remark 2.4 와 같은 물음이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 사건, 확률변수, $\mathbb{E}(X; A)$, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 측도는 [[measure|측도와 측도공간]]의 것이다. 생성한 σ-대수 $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이고, 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간이고, $\nu$는 $(\Omega, \mathcal{F})$ 위의 측도로서 모든 $B \in \mathcal{F}$에서 $\nu(B) \le P(B)$이다. 이것을 $\nu \le P$로 쓴다.

**유한열과 원자.** $F = (C_1, \dots, C_m)$을 사건의 유한열이라 하자($m = 0$이면 빈 열이다). $\sigma(\{C_1, \dots, C_m\})$을 $\sigma(F)$로 쓴다. $\omega \in \Omega$에 대하여
$$
\begin{aligned}
A_F(\omega) = \{&\omega' \in \Omega : 1 \le i \le m \text{인} \\
&\text{모든 } i \text{에서 } \omega' \in C_i \text{인 것은} \\
&\text{정확히 } \omega \in C_i \text{일 때}\}
\end{aligned}
$$
로 두고, 이런 꼴의 집합을 $F$의 **원자**(atom)라 한다. $m = 0$이면 원자는 $\Omega$ 하나이다.

**밀도와 에너지.** 함수 $h_F : \Omega \to \mathbb{R}$를, $P(A_F(\omega)) > 0$이면 $h_F(\omega) = \nu(A_F(\omega))/P(A_F(\omega))$, $P(A_F(\omega)) = 0$이면 $h_F(\omega) = 0$으로 정하고 $F$에 대한 $\nu$의 **밀도**라 한다. 아래 (2)에 의해 $h_F$는 값이 $0$ 이상 $1$ 이하인 확률변수이다. 실수
$$
e(F) = \mathbb{E}(h_F^2)
$$
을 $F$의 **에너지**(energy)라 한다.

다음이 성립한다. 아래에서 $F$는 사건의 유한열이다.

1. (원자) $F$의 길이가 $m$이면 서로 다른 원자는 많아야 $2^m$개이고, 서로 다른 두 원자는 서로소이며, $\Omega$의 각 원소는 원자 하나에 든다. $\sigma(F)$의 원소는 정확히 원자 몇 개(없어도 된다)의 합집합이다. 실숫값 함수가 $\sigma(F)$-가측인 것은 정확히 각 원자 위에서 상수일 때이다.
2. (정하는 등식) $h_F$는 $\sigma(F)$-가측이고 모든 점에서 $0 \le h_F \le 1$이며, 모든 $B \in \sigma(F)$에서
   $$
   \nu(B) = \mathbb{E}(h_F; B)
   $$
   이다.
3. (더 큰 σ-대수의 밀도) $\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수이고 $F$의 모든 항이 $\mathcal{G}$의 원소이며, $h$가 $\mathcal{G}$-가측이고 적분가능한 확률변수로서 모든 $B \in \mathcal{G}$에서 $\nu(B) = \mathbb{E}(h; B)$라 하자. 그러면 거의 확실히 $0 \le h \le 1$이고
   $$
   \mathbb{E}\bigl((h - h_F)^2\bigr) = \mathbb{E}(h^2) - e(F)
   $$
   이다. 특히 $e(F) \le \mathbb{E}(h^2)$이다.
4. (에너지의 증가) $F'$이 사건의 유한열이고 $\sigma(F) \subseteq \sigma(F')$이면
   $$
   \begin{aligned}
   &\mathbb{E}\bigl((h_{F'} - h_F)^2\bigr) \\
   &\quad = e(F') - e(F) \ge 0
   \end{aligned}
   $$
   이다. $\sigma(F) = \sigma(F')$이면 모든 점에서 $h_F = h_{F'}$이다.
5. (에너지의 범위) $\nu(\Omega)^2 \le e(F) \le \nu(\Omega) \le 1$이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space and $\nu$ a measure on $(\Omega, \mathcal{F})$ with $\nu(B) \le P(B)$ for all $B \in \mathcal{F}$; we write $\nu \le P$. Let $F = (C_1, \dots, C_m)$ be a finite sequence of events ($m = 0$ is allowed) and $\sigma(F) = \sigma(\{C_1, \dots, C_m\})$. The **atom** $A_F(\omega)$ is the set of all $\omega'$ that lie in exactly the same $C_i$ as $\omega$. The **density** of $\nu$ for $F$ is the function $h_F$ with $h_F(\omega) = \nu(A_F(\omega))/P(A_F(\omega))$ if $P(A_F(\omega)) > 0$ and $h_F(\omega) = 0$ otherwise. The **energy** of $F$ is $e(F) = \mathbb{E}(h_F^2)$.

1. There are at most $2^m$ distinct atoms, distinct atoms are disjoint, and every point lies in one. The elements of $\sigma(F)$ are exactly the unions of some (possibly no) atoms. A real function is $\sigma(F)$-measurable exactly when it is constant on each atom.
2. $h_F$ is $\sigma(F)$-measurable, $0 \le h_F \le 1$ everywhere, and $\nu(B) = \mathbb{E}(h_F; B)$ for every $B \in \sigma(F)$.
3. Let $\mathcal{G}$ be a sub-σ-algebra of $\mathcal{F}$ containing all terms of $F$, and let $h$ be a $\mathcal{G}$-measurable integrable random variable with $\nu(B) = \mathbb{E}(h; B)$ for all $B \in \mathcal{G}$. Then $0 \le h \le 1$ almost surely and $\mathbb{E}((h - h_F)^2) = \mathbb{E}(h^2) - e(F)$. In particular $e(F) \le \mathbb{E}(h^2)$.
4. If $F'$ is a finite sequence of events with $\sigma(F) \subseteq \sigma(F')$, then $\mathbb{E}((h_{F'} - h_F)^2) = e(F') - e(F) \ge 0$. If $\sigma(F) = \sigma(F')$, then $h_F = h_{F'}$ everywhere.
5. $\nu(\Omega)^2 \le e(F) \le \nu(\Omega) \le 1$.
:::

## 직관

지도 위에 땅값의 총액만 적혀 있고 한 점의 값은 모른다고 합시다. 지도를 몇 개의 구역으로 나누면 구역마다 총액을 넓이로 나눈 평균값을 적을 수 있습니다. 이것이 $h_F$입니다. 구역을 더 잘게 나누면 평균값의 지도가 자세해집니다.

에너지는 지도가 얼마나 자세한지를 재는 수입니다. 구역을 나누어도 전체의 평균은 그대로이지만, 비싼 곳과 싼 곳이 갈라지면 평균값의 제곱을 평균한 것은 커집니다. (4)는 그 늘어난 양이 바로 두 지도의 차이의 크기라고 말합니다. 직각삼각형에서 빗변의 제곱이 다른 두 변의 제곱의 합인 것과 같은 꼴입니다.

그리고 에너지는 $1$을 넘지 못합니다. 그래서 구역을 계속 나누어 가면 늘어날 여지가 점점 줄고, 지도는 어느 단계부터 거의 바뀌지 않습니다. 밀도의 극한을 만드는 데 필요한 것은 이것뿐입니다.

## 증명

:::idea
모든 것이 유한 개의 조각 위의 계산이다. $h_F$는 조각마다 상수이므로 $h$와 $h_F$를 곱한 것의 기댓값은 조각마다 $\nu$의 값에 상수를 곱해 더한 것이고, $h_F$의 제곱의 기댓값도 같은 합이다. 그래서 제곱을 전개하면 가운데 항이 정리된다.
:::

:::hint
(3)에서 $\mathbb{E}(h\,h_F)$를 원자마다 나누어 계산하라. 원자 $A$ 위에서 $h_F$는 상수이고 $\mathbb{E}(h; A) = \nu(A)$이다.
:::

:::proof
**(1)** $\omega'' \in A_F(\omega) \cap A_F(\omega')$이면 세 점은 같은 $C_i$들에 들므로 $A_F(\omega) = A_F(\omega')$이다. 그러므로 서로 다른 원자는 서로소이고, $\omega \in A_F(\omega)$이다. 원자는 $\omega$가 드는 번호 $i$의 집합으로 정해지므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]에 의해 많아야 $2^m$개이다.

원자는 $C_i$나 $\Omega - C_i$의 유한 교집합($m = 0$이면 $\Omega$)이므로 $\sigma(F)$의 원소이다. 원자 몇 개의 합집합 전체의 집합족은 $\Omega$를 원소로 갖고, 여집합은 나머지 원자의 합집합이며, 가산 합집합도 원자 몇 개의 합집합이므로 σ-대수이다. $C_i$는 그것과 만나는 원자를 모두 포함하므로 원자의 합집합이다. 따라서 이 집합족은 $\sigma(F)$이다.

$f$가 $\sigma(F)$-가측이고 $\omega$가 원자 $A$의 원소이면 $\{f = f(\omega)\}$는 $\sigma(F)$의 원소이고 $\omega$를 원소로 가지므로 $A$를 포함한다. 거꾸로 각 원자 위에서 상수인 함수는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (3)에 의해 $\sigma(F)$-가측이다.

**(2)** 서로 다른 원자를 $A_1, \dots, A_N$이라 하고 $A_j$ 위의 $h_F$의 값을 $c_j$라 하자. $\nu \le P$이므로 $0 \le c_j \le 1$이고, $P(A_j) = 0$이면 $\nu(A_j) = 0$이다. 그러므로 모든 $j$에서
$$
\mathbb{E}(h_F; A_j) = c_j\,P(A_j) = \nu(A_j)
$$
이다. 가측성은 (1)이다. $B \in \sigma(F)$는 서로소인 원자 몇 개의 합집합이므로 더하면 된다.

**(3)** $B = \{h < 0\}$으로 두면 $B \in \mathcal{G}$이고 $0 \le \nu(B) = \mathbb{E}(h; B)$이다. $h\chi_B \le 0$이므로 $\mathbb{E}(|h|\chi_B) = 0$이고 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(B) = 0$이다. $B' = \{h > 1\}$에서는 $\mathbb{E}((h - 1)\chi_{B'}) = \nu(B') - P(B') \le 0$이고 $(h - 1)\chi_{B'} \ge 0$이므로 같은 까닭으로 $P(B') = 0$이다.

이제 $h$와 $h_F$는 거의 확실히 절댓값이 $1$ 이하이므로 [[bounded-convergence-theorem-for-finite-measures|유한 측도에서의 유계 수렴 정리]]의 (3)에 의해 $h^2$, $hh_F$, $h_F^2$은 적분가능하다. $F$의 항이 $\mathcal{G}$에 들므로 원자도 $\mathcal{G}$의 원소이고
$$
\begin{aligned}
\mathbb{E}(h\,h_F) &= \sum_{j=1}^{N} c_j\,\mathbb{E}(h; A_j) \\
&= \sum_{j=1}^{N} c_j\,\nu(A_j) \\
&= \sum_{j=1}^{N} c_j^2\,P(A_j) = e(F)
\end{aligned}
$$
이다. 셋째 등호는 (2)에서 보인 $\nu(A_j) = c_j\,P(A_j)$이다. [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((h - h_F)^2\bigr) \\
&\quad = \mathbb{E}(h^2) - 2\,\mathbb{E}(h\,h_F) + \mathbb{E}(h_F^2) \\
&\quad = \mathbb{E}(h^2) - e(F)
\end{aligned}
$$
이다.

**(4)** $\mathcal{G} = \sigma(F')$, $h = h_{F'}$으로 두면 (2)에 의해 (3)의 가정이 성립한다. $\sigma(F) = \sigma(F')$이면 (1)에 의해 원자는 공집합이 아닌 $\sigma(F)$의 원소 가운데 그보다 작은 공집합 아닌 원소를 포함하지 않는 것이므로 두 열의 원자가 같다. 그러므로 밀도도 같다.

**(5)** 빈 열 $F_0$의 원자는 $\Omega$ 하나이고 $P(\Omega) = 1$이므로 $h_{F_0}$는 값이 $\nu(\Omega)$인 상수함수이고 $e(F_0) = \nu(\Omega)^2$이다. $\sigma(F_0) = \{\emptyset, \Omega\} \subseteq \sigma(F)$이므로 첫 부등식은 (4)이다. $0 \le h_F \le 1$이므로 $h_F^2 \le h_F$이고 $e(F) \le \mathbb{E}(h_F) = \nu(\Omega) \le P(\Omega) = 1$이다.
:::

## 예시와 반례

:::example[점 네 개에서 사건을 하나씩 더하기]
$\Omega = \{1, 2, 3, 4\}$의 각 점에 확률 $1/4$을 주고, 점마다의 $\nu$의 값을 차례로 $\tfrac14, \tfrac18, 0, \tfrac18$이라 합시다. $C_1 = \{1, 2\}$, $C_2 = \{1, 3\}$으로 둡니다.

- 빈 열에서는 밀도가 상수 $1/2$이고 에너지는 $1/4$입니다.
- $(C_1)$에서는 밀도가 $\{1, 2\}$에서 $3/4$, $\{3, 4\}$에서 $1/4$이고 에너지는 $5/16$입니다.
- $(C_1, C_2)$에서는 밀도가 차례로 $1, \tfrac12, 0, \tfrac12$이고 에너지는 $3/8$입니다.

두 번 모두 에너지가 $1/16$씩 늘었습니다. 처음 두 밀도의 차는 모든 점에서 절댓값이 $1/4$이므로 그 제곱의 기댓값도 $1/16$이어서 (4)와 맞습니다.
:::

:::counterexample[어느 쪽도 더 자세하지 않으면 (4)의 등식이 깨지는 경우]
위의 예에서 $F = (C_1)$과 $F' = (C_2)$를 견주어 봅시다. $F'$의 밀도는 모든 점에서 $1/2$이고 에너지는 $1/4$이므로 $e(F') - e(F) = -1/16$입니다. 그러나 두 밀도의 차의 제곱의 기댓값은 $1/16$입니다. $\{1, 2\}$가 $\sigma(F')$의 원소가 아니어서 가운데 항의 계산을 할 수 없습니다.
:::

## 확인 질문

:::check[확률이 $0$인 원자에서 값을 $0$ 대신 다른 수로 정하면 (2)의 등식이 달라지는가?]
달라지지 않습니다. 그 원자의 확률이 $0$이므로 $\mathbb{E}(h_F; B)$에 보태는 양은 늘 $0$입니다. $0$ 이상 $1$ 이하의 수로 정하면 (2)의 나머지도 그대로입니다. $0$으로 정한 것은 식 하나로 못박아 두기 위해서입니다.
:::

:::check[$\nu \le P$라는 가정은 (2)의 어디에 쓰였는가?]
두 군데입니다. $h_F$의 값이 $1$ 이하라는 것, 그리고 $P(A) = 0$인 원자에서 $\nu(A) = 0$이라는 것입니다. 둘째가 없으면 확률이 $0$인 원자에 놓인 $\nu$의 값을 어떤 밀도로도 나타낼 수 없습니다.
:::
