---
title: π-λ 정리와 유한 측도의 유일성
title_en: "The π-λ Theorem and Uniqueness of Finite Measures"
aliases: ["π-λ 정리", "딘킨의 π-λ 정리", "π-계", "λ-계", "딘킨 계", "측도의 유일성 정리", "pi-lambda theorem", "pi-system", "lambda-system", "Dynkin system"]
kind: theorem
field: measure-theory
msc: ["28A05", "28A12", "60A10"]
level: grad
summary: "두 원소의 교집합에 닫힌 집합족이 생성한 σ-대수는, 그 집합족을 포함하고 여집합과 서로소인 가산 합집합에 닫힌 가장 작은 집합족과 같다는 것을 증명하고, 전체의 측도가 같은 두 유한 측도가 그런 집합족에서 같으면 생성한 σ-대수 전체에서 같다는 것을 끌어낸다."
requires: [set-operations, family-of-sets, sequence-of-sets, sigma-algebra, generated-sigma-algebra, measure, measure-examples, properties-of-measures, borel-sigma-algebra-on-reals]
proof: full
sources:
  - ref: sandoval-romero-measure-and-integration
    loc: "2.5절 Dynkin classes, Definition 2.44, Definition 2.48 (p.47), Proposition 2.49, Example 2.50 (p.48), Proposition 2.51 (p.48–49), Theorem 2.55 (p.49), Lemmas 2.56–2.58, Corollary 2.59 (p.50), Exercises 2.37–2.38 (p.57); 4.4절 Uniqueness of measures, Theorem 4.36, Example 4.37 (p.110), Theorem 4.38 (p.111)"
    checked: original
    note: "출처의 λ-계는 포함된 것의 차와 증가하는 합집합에 닫혀 있다는 조건으로 정하고(Definition 2.48), 이 항목은 여집합과 서로소인 합집합으로 정해 그 두 성질을 (1)의 (i)에서 끌어낸다. 두 정의를 견주는 것은 출처의 Exercise 2.38 이기도 하다. (2)의 증명은 출처 p.49–50 과 같은 길이다. 출처의 π-계는 공집합이 아닌 집합족이고, 이 항목은 빈 집합족도 허용한다. 유일성 (4)에서 출처는 생성한 σ-대수를 K_j 로 줄인 것이 줄인 집합족으로 생성된다는 것을 쓰고, 이 항목은 측도를 K_j 로 축약해 (3)을 바로 쓴다. 반례 '동전 두 개의 두 확률: π-계가 아닌 집합족에서만 같은 경우'는 출처 Example 4.37(p.110)과 같은 생각으로, 두 원소씩 묶은 집합에서는 같고 전체에서는 다른 두 측도를 네 점 위에 만든 것이다. 예시 '반직선의 값으로 정해지는 ℝ 위의 확률'의 π-계는 출처 Exercise 2.37 의 P₁ 과 같고, 둘째 확인 질문의 집합족은 출처 Example 2.50(p.48)의 것과 같다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "Theorem 9.4, Corollary 9.5 (p.158)"
    checked: original
    note: "출처는 전체 집합을 포함하고 포함된 것의 차와 증가하는 합집합에 닫힌 집합족으로 (2)를 적는다. Corollary 9.5 의 (i)과 (ii)는 이 항목의 (3), (4)와 같은 사실이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/PiSystem.lean:71"
    checked: original
    note: "이 판의 π-계는 교집합이 공집합이 아닌 두 원소에 대해서만 교집합이 다시 들기를 요구한다. 이 항목의 정의는 공집합인 경우에도 요구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
σ-대수와 그 조건 (σ1)–(σ3)은 [[sigma-algebra|σ-대수와 가측공간]]의 것이고, 생성한 σ-대수 $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 집합열과 서로소, 증가한다는 말은 [[sequence-of-sets|집합열]]의 것이고, 측도는 [[measure|측도와 측도공간]]의 것이다. 아래에서 $\Omega$는 집합이고 $\mathcal{C}$는 $\Omega$의 집합족, 곧 $\mathcal{C} \subseteq \mathscr{P}(\Omega)$이다.

**π-계.** $\mathcal{C}$의 모든 원소 $A$, $B$에서 $A \cap B \in \mathcal{C}$일 때 $\mathcal{C}$를 $\Omega$ 위의 **π-계**(π-system)라 한다. 빈 집합족도 π-계이다.

**λ-계.** $\Omega$의 집합족 $\mathcal{L}$이 다음 세 조건을 만족할 때 $\Omega$ 위의 **λ-계**(λ-system)라 한다.

- (λ1) $\Omega \in \mathcal{L}$이다.
- (λ2) $A \in \mathcal{L}$이면 $\Omega - A \in \mathcal{L}$이다.
- (λ3) $(A_n)$이 서로소인 집합열이고 모든 $n$에서 $A_n \in \mathcal{L}$이면 $\bigcup_{n=1}^{\infty} A_n \in \mathcal{L}$이다.

$\mathcal{C}$를 포함하는 $\Omega$ 위의 λ-계 모두의 교집합을 $\lambda(\mathcal{C})$로 쓴다. $\mathscr{P}(\Omega)$가 그런 λ-계이므로 이 교집합은 정해진다.

다음이 성립한다.

1. (λ-계의 성질) $\mathcal{L}$이 $\Omega$ 위의 λ-계라 하자.
   - (i) $\emptyset \in \mathcal{L}$이다. $A$, $B$가 $\mathcal{L}$의 원소이고 $A \subseteq B$이면 $B - A \in \mathcal{L}$이다. $\mathcal{L}$의 원소로 된 증가하는 집합열의 합집합은 $\mathcal{L}$의 원소이다.
   - (ii) $\lambda(\mathcal{C})$는 λ-계이고 $\mathcal{C} \subseteq \lambda(\mathcal{C})$이다. $\mathcal{C} \subseteq \mathcal{L}$이면 $\lambda(\mathcal{C}) \subseteq \mathcal{L}$이다.
   - (iii) $\Omega$의 집합족이 σ-대수인 것은 정확히 π-계이면서 λ-계일 때이다.
2. (π-λ 정리) $\mathcal{C}$가 π-계이면 $\lambda(\mathcal{C}) = \sigma(\mathcal{C})$이다. 따라서 $\mathcal{C}$가 π-계이고 $\mathcal{L}$이 $\mathcal{C} \subseteq \mathcal{L}$인 λ-계이면 $\sigma(\mathcal{C}) \subseteq \mathcal{L}$이다.
3. (유한 측도의 유일성) $(\Omega, \mathcal{M})$이 가측공간, $\mathcal{C} \subseteq \mathcal{M}$이 π-계이고, $\mu$, $\nu$가 $(\Omega, \mathcal{M})$ 위의 측도라 하자. $\mu(\Omega) = \nu(\Omega) < \infty$이고 $\mathcal{C}$의 모든 원소 $A$에서 $\mu(A) = \nu(A)$이면, $\sigma(\mathcal{C})$의 모든 원소 $E$에서 $\mu(E) = \nu(E)$이다.
4. (유한한 집합으로 덮을 때) $(\Omega, \mathcal{M})$, $\mathcal{C}$, $\mu$, $\nu$가 (3)과 같되 전체의 측도에 관한 가정만 뺀 것이라 하자. $\mathcal{C}$의 원소로 된 증가하는 집합열 $(K_j)$가 있어 $\bigcup_{j=1}^{\infty} K_j = \Omega$이고 모든 $j$에서 $\mu(K_j) < \infty$이면, $\sigma(\mathcal{C})$의 모든 원소 $E$에서 $\mu(E) = \nu(E)$이다.
:::

:::english
Let $\Omega$ be a set and $\mathcal{C} \subseteq \mathscr{P}(\Omega)$. We call $\mathcal{C}$ a **π-system** if $A \cap B \in \mathcal{C}$ for all $A, B \in \mathcal{C}$; the empty family is a π-system. A family $\mathcal{L} \subseteq \mathscr{P}(\Omega)$ is a **λ-system** if (λ1) $\Omega \in \mathcal{L}$; (λ2) $A \in \mathcal{L}$ implies $\Omega - A \in \mathcal{L}$; (λ3) the union of every pairwise disjoint sequence of elements of $\mathcal{L}$ is in $\mathcal{L}$. Let $\lambda(\mathcal{C})$ be the intersection of all λ-systems on $\Omega$ containing $\mathcal{C}$; it is defined because $\mathscr{P}(\Omega)$ is one of them.

1. Let $\mathcal{L}$ be a λ-system on $\Omega$. (i) $\emptyset \in \mathcal{L}$; if $A, B \in \mathcal{L}$ and $A \subseteq B$ then $B - A \in \mathcal{L}$; the union of an increasing sequence of elements of $\mathcal{L}$ is in $\mathcal{L}$. (ii) $\lambda(\mathcal{C})$ is a λ-system containing $\mathcal{C}$, and $\mathcal{C} \subseteq \mathcal{L}$ implies $\lambda(\mathcal{C}) \subseteq \mathcal{L}$. (iii) A family of subsets of $\Omega$ is a σ-algebra if and only if it is both a π-system and a λ-system.
2. (π-λ theorem) If $\mathcal{C}$ is a π-system, then $\lambda(\mathcal{C}) = \sigma(\mathcal{C})$. Hence if $\mathcal{C}$ is a π-system and $\mathcal{L}$ is a λ-system with $\mathcal{C} \subseteq \mathcal{L}$, then $\sigma(\mathcal{C}) \subseteq \mathcal{L}$.
3. (Uniqueness of finite measures) Let $(\Omega, \mathcal{M})$ be a measurable space, $\mathcal{C} \subseteq \mathcal{M}$ a π-system, and $\mu$, $\nu$ measures on $(\Omega, \mathcal{M})$. If $\mu(\Omega) = \nu(\Omega) < \infty$ and $\mu(A) = \nu(A)$ for all $A \in \mathcal{C}$, then $\mu(E) = \nu(E)$ for all $E \in \sigma(\mathcal{C})$.
4. (Covering by sets of finite measure) Let $(\Omega, \mathcal{M})$, $\mathcal{C}$, $\mu$, $\nu$ be as in (3) without the assumption on the total measures. If there is an increasing sequence $(K_j)$ of elements of $\mathcal{C}$ with $\bigcup_{j=1}^{\infty} K_j = \Omega$ and $\mu(K_j) < \infty$ for all $j$, then $\mu(E) = \nu(E)$ for all $E \in \sigma(\mathcal{C})$.
:::

## 직관

측도 둘이 같은지 알고 싶은데 σ-대수의 원소는 너무 많고, 하나하나를 식으로 적을 수도 없습니다. 생성하는 집합족에서만 비교하고 끝내고 싶습니다. 두 측도가 같은 값을 주는 집합을 모두 모으면 여집합과 서로소인 합집합에는 닫혀 있지만, 교집합에도 닫혀 있는지는 알 수 없습니다. 그래서 모은 것이 σ-대수라고 바로 말할 수 없습니다.

π-λ 정리는 이 틈을 메웁니다. 교집합은 생성하는 집합족에서만 확인하면 되고, 나머지는 여집합과 서로소인 합집합만으로 따라온다는 것입니다. 두 가게의 가격이 같은지 볼 때, 묶음과 그 겹치는 부분의 가격을 모두 맞추어 보면 나머지는 더하기와 빼기로 정해지는 것과 비슷합니다.

## 증명

:::idea
λ-계가 π-계이기도 하면 σ-대수이다. 그러므로 $\lambda(\mathcal{C})$가 교집합에 닫혀 있다는 것만 보이면 된다. $A$를 고정하고 $E \cap A \in \lambda(\mathcal{C})$인 $E$를 모으면 λ-계이다. 먼저 $A$를 $\mathcal{C}$에서, 다음에 $\lambda(\mathcal{C})$에서 잡아 가장 작다는 성질을 두 번 쓴다. 유일성은 두 측도가 같은 값을 주는 집합 전체가 λ-계라는 데서 나온다.
:::

:::hint
$A \subseteq B$이면 $\Omega - (B - A)$는 서로소인 두 집합 $\Omega - B$와 $A$의 합집합이다.
:::

:::hint
$\mathcal{L} = \lambda(\mathcal{C})$이고 $A \in \mathcal{L}$일 때 $\mathcal{L}_A = \{E \subseteq \Omega : E \cap A \in \mathcal{L}\}$이 λ-계임을 보이라. 여집합에서는 $(\Omega - E) \cap A = A - (E \cap A)$이다.
:::

:::proof
**(1)** (i) $\emptyset = \Omega - \Omega \in \mathcal{L}$이다. 그래서 서로소인 두 원소 뒤를 $\emptyset$으로 채우면 (λ3)에 의해 서로소인 두 원소의 합집합도 $\mathcal{L}$에 든다. $A \subseteq B$이면 $\Omega - B$와 $A$는 서로소이고
$$
B - A = \Omega - \bigl((\Omega - B) \cup A\bigr)
$$
이므로 $B - A \in \mathcal{L}$이다. $(A_n)$이 $\mathcal{L}$의 원소로 된 증가하는 집합열이면 [[sequence-of-sets|집합열]]의 (7)에 의해 $E_1 = A_1$, $E_{n+1} = A_{n+1} - A_n$인 집합열은 서로소이고 합집합이 $\bigcup_{n=1}^{\infty} A_n$이다. 방금 보인 것에 의해 $E_n \in \mathcal{L}$이므로 (λ3)으로 끝난다.

(ii) (λ1)–(λ3)은 λ-계들의 교집합에서도 성립한다. 나머지는 교집합의 정의이다.

(iii) σ-대수는 [[sigma-algebra|σ-대수와 가측공간]]의 (1)에 의해 π-계이고, (σ1)–(σ3)에 의해 λ-계이다. 거꾸로 $\mathcal{L}$이 π-계이면서 λ-계라 하자. $A, B \in \mathcal{L}$이면
$$
\begin{aligned}
&A \cup B \\
&\quad = \Omega - \bigl((\Omega - A) \cap (\Omega - B)\bigr)
\end{aligned}
$$
가 $\mathcal{L}$에 든다. $(A_n)$이 $\mathcal{L}$의 원소로 된 집합열이면 귀납법으로 $F_N = \bigcup_{n=1}^{N} A_n$이 모두 $\mathcal{L}$에 들고, $(F_N)$은 증가하며 합집합이 $\bigcup_{n=1}^{\infty} A_n$이다. (i)에 의해 (σ3)이 성립한다.

**(2)** $\mathcal{L} = \lambda(\mathcal{C})$라 하고, $A \in \mathcal{L}$에 대하여
$$
\mathcal{L}_A = \{E \subseteq \Omega : E \cap A \in \mathcal{L}\}
$$
로 두자. $\mathcal{L}_A$는 λ-계이다. $\Omega \cap A = A \in \mathcal{L}$이므로 (λ1)이 성립한다. $E \in \mathcal{L}_A$이면 $(\Omega - E) \cap A = A - (E \cap A)$이고 $E \cap A \subseteq A$이므로 (1)의 (i)에 의해 (λ2)가 성립한다. $(E_n)$이 $\mathcal{L}_A$의 원소로 된 서로소인 집합열이면 $\bigl(\bigcup_{n=1}^{\infty} E_n\bigr) \cap A$는 서로소인 집합 $E_n \cap A \in \mathcal{L}$의 합집합이므로 (λ3)이 성립한다.

$A \in \mathcal{C}$라 하자. $\mathcal{C}$가 π-계이므로 $\mathcal{C} \subseteq \mathcal{L}_A$이고, (1)의 (ii)에 의해 $\mathcal{L} \subseteq \mathcal{L}_A$이다. 곧 $E \in \mathcal{L}$이고 $A \in \mathcal{C}$이면 $E \cap A \in \mathcal{L}$이다. 이 말은 $E \in \mathcal{L}$이면 $\mathcal{C} \subseteq \mathcal{L}_E$라는 것이므로, 다시 $\mathcal{L} \subseteq \mathcal{L}_E$이다. 따라서 $\mathcal{L}$은 π-계이고, (1)의 (iii)에 의해 σ-대수이다.

$\mathcal{C} \subseteq \mathcal{L}$이므로 [[generated-sigma-algebra|생성한 σ-대수]]의 (2)의 (ii)에 의해 $\sigma(\mathcal{C}) \subseteq \mathcal{L}$이고, $\sigma(\mathcal{C})$는 $\mathcal{C}$를 포함하는 λ-계이므로 $\mathcal{L} \subseteq \sigma(\mathcal{C})$이다. 둘째 문장은 이 등식과 (1)의 (ii)이다.

**(3)** $\mathcal{D} = \{E \in \mathcal{M} : \mu(E) = \nu(E)\}$로 두자. 가정에 의해 $\Omega \in \mathcal{D}$이고 $\mathcal{C} \subseteq \mathcal{D}$이다. 두 측도가 유한하므로 [[measure|측도와 측도공간]]의 (2)의 (i)에 의해 $\mu(\Omega - E) = \mu(\Omega) - \mu(E)$이고 $\nu$도 그러하여 (λ2)가 성립한다. (λ3)은 (M2)이다. 곧 $\mathcal{D}$는 λ-계이고, (2)에 의해 $\sigma(\mathcal{C}) \subseteq \mathcal{D}$이다.

**(4)** $j$를 고정하고 [[measure-examples|측도의 예]]의 (6)의 (i)의 축약 $\mu^{K_j}(B) = \mu(K_j \cap B)$와 $\nu^{K_j}$를 생각하자. $K_j \in \mathcal{C}$이므로 $\mu(K_j) = \nu(K_j)$이고, 곧 두 축약은 전체의 측도가 같고 유한하다. $A \in \mathcal{C}$이면 $K_j \cap A \in \mathcal{C}$이므로 두 축약은 $A$에서 같다. (3)에 의해 $E \in \sigma(\mathcal{C})$이면 $\mu(K_j \cap E) = \nu(K_j \cap E)$이다. $j$번째 항이 $K_j \cap E$인 집합열은 증가하고 합집합이 $E$이므로, [[properties-of-measures|측도의 연속성]]의 (1)의 (i)에 의해 $\mu(E) = \nu(E)$이다.
:::

## 예시와 반례

:::example[반직선의 값으로 정해지는 ℝ 위의 확률]
$\mathbb{R}$에서 $\{t : t \le c\}$ 꼴의 집합 전체는 π-계입니다. $c$와 $c'$에서 나온 두 집합의 교집합은 둘 가운데 작은 수에서 나온 집합이기 때문입니다. [[borel-sigma-algebra-on-reals|ℝ 의 보렐 σ-대수]]의 (3)의 (vi)에 의해 이 집합족은 $\mathscr{B}(\mathbb{R})$를 생성합니다. 그러므로 (3)에 의해 $\mathscr{B}(\mathbb{R})$ 위에서 전체의 측도가 $1$인 두 측도는, 모든 반직선에서 같으면 모든 보렐 집합에서 같습니다.
:::

:::counterexample[동전 두 개의 두 확률: π-계가 아닌 집합족에서만 같은 경우]
$\Omega = \{HH, HT, TH, TT\}$에서 $P$는 네 점에 $1/4$씩을, $Q$는 $HH$와 $TT$에 $1/2$씩을 주는 확률이라 합시다. 첫 동전이 앞면인 사건 $A = \{HH, HT\}$와 둘째 동전이 앞면인 사건 $B = \{HH, TH\}$에서 $P$와 $Q$의 값은 모두 $1/2$입니다. 그러나 $P(A \cap B) = 1/4$이고 $Q(A \cap B) = 1/2$입니다. 집합족 $\{A, B\}$는 $\Omega$의 모든 부분집합을 생성하지만 π-계가 아니어서 (3)을 쓸 수 없습니다. 이때 $P$와 $Q$의 값이 같은 집합 전체는 $A$와 $B$를 원소로 갖고 $A \cap B$는 원소로 갖지 않으므로, σ-대수가 아닌 λ-계입니다.
:::

:::counterexample[전체의 측도가 다르면 π-계에서 같아도 다른 두 측도]
$\Omega = \{1\}$, $\mathcal{C} = \emptyset$이라 하고, $\mu(\Omega) = 1$, $\nu(\Omega) = 2$인 두 측도를 봅시다. 빈 집합족 위에서는 비교할 것이 없으므로 $\mathcal{C}$의 모든 원소에서 두 측도가 같다는 말은 참입니다. 그러나 $\sigma(\mathcal{C}) = \{\emptyset, \Omega\}$의 원소 $\Omega$에서 값이 다릅니다. (3)에서 전체의 측도가 같다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(4)에서 $\nu(K_j) < \infty$는 왜 따로 가정하지 않는가?]
$K_j$가 $\mathcal{C}$의 원소이므로 $\nu(K_j) = \mu(K_j)$이고, 오른쪽이 유한하다고 가정했기 때문입니다. $K_j$가 $\mathcal{C}$의 원소라는 것은 축약한 두 측도가 $\mathcal{C}$에서 같다는 것을 보일 때에도 쓰입니다.
:::

:::check[$\{1, 2, 3, 4\}$의 부분집합 가운데 원소의 개수가 짝수인 것 전체는 λ-계인가? π-계인가?]
λ-계이고 π-계는 아닙니다. 전체 집합의 원소는 $4$개이고, 짝수 개를 뺀 나머지는 짝수 개이며, 서로소인 것들의 합집합의 원소의 개수는 짝수들의 합입니다. 그러나 $\{1, 2\} \cap \{2, 3\} = \{2\}$의 원소는 한 개입니다.
:::
