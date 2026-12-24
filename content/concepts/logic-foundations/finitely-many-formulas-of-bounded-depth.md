---
title: 깊이가 정해진 특성 논리식은 유한 개이다
title_en: Finitely many characteristic formulas of bounded depth
aliases: [특성 논리식, 힌티카 논리식, Hintikka formula, characteristic formula, Hin]
kind: theorem
field: logic-foundations
msc: ["03C07", "03C13"]
level: undergrad
summary: 유한한 언어에 함수 기호가 상수 기호뿐이면, 깊이마다 유한 개의 특성 논리식을 적어 어느 구조의 어느 원소의 열도 그 가운데 정확히 하나를 만족시키게 할 수 있다. 두 열이 같은 특성 논리식을 갖는 조건을 한 단계 낮은 깊이의 특성 논리식으로 나타내고, 언어에 대한 두 가정을 빼면 깊이가 1인 문장만으로도 서로 구별되는 것이 무한히 많음을 보인다.
requires: [first-order-language, term-and-first-order-formula, structure-for-a-language, formula-with-parameters, quantifier-depth, finite-set, number-of-elements-is-unique, formulas-of-countable-language-are-countable, recursion-theorem, well-ordering-principle, free-variables-and-sentences, number-of-functions, mathematical-induction, image-of-finite-set]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, Proposition prop:qr-finite, Theorem thm:b-n-f 의 증명 가운데 T^a_n 을 정하는 문단, content/model-theory/basics/partial-iso.tex:122–133, 199–213"
    checked: original
    note: "출처의 Proposition 은 술어 기호와 상수 기호가 유한 개 있고 함수 기호가 없는 언어에서 깊이가 n 이하인 문장이 논리적 동치를 빼면 유한 개라고 하고, 증명은 'By induction on n' 한 마디이다. 이 항목은 유한 개의 대표를 직접 적는다. '유한 개'라는 진술 자체는 에렌포이히트–프라이세 정리의 (4)에 있다. 증명에서 원소를 하나 더한 열이 만족시키는 깊이 n 이하의 식을 하나로 묶어 앞에 ∃ 를 붙이는 것이 특성 논리식의 첫째 부분과 같은 생각이다. 출처가 언어에 붙이는 두 조건, 곧 기호가 유한 개라는 것과 함수 기호가 없다는 것을 하나씩 뺀 경우가 (4)의 (i)과 (ii)이다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "2.2절, Lemma 2.1 과 그 증명, pp.8–10; 각주 3, p.10"
    checked: original
    note: "출처는 그래프에서 원소의 열의 동치류 α 를, 꼭짓점을 하나 더했을 때 닿는 동치류의 집합 S(α)로 정해지는 것으로 보고, S(α)의 식마다 ∃ 를 붙인 것과 나머지 식의 부정에 ∀ 를 붙인 것을 이어 정의하는 식을 만든다. 이것이 힌티카의 논리식의 한 변형이라고 각주 3 이 적는다. 이 항목은 나머지를 부정하는 대신 S 의 식 가운데 하나가 성립한다고 적는다. 출처는 개수의 상한 f(k, s) ≤ 2^{f(k, s+1)}도 적고, (1)의 둘째 부등식이 같은 꼴이다. 출처는 서로 구별되는 동치류만 세고, 이 항목은 모형이 없는 식까지 넣어 센다. p.9 는 ≡₁ 의 동치류가 하나이고 ∀x(x = x)로 정의된다고 적으며, 예시 '빈 언어의 깊이 1인 특성 논리식'과 닮았다. 같은 쪽이 깊이가 0 일 때 두 꼭짓점마다 같거나, 인접하거나, 인접하지 않은 세 가지를 세는 것은 예시 '그래프에서 꼭짓점 하나의 깊이 1인 특성 논리식'에서 둘째 꼭짓점의 경우를 나누는 것과 겹친다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어 $L$, 함수 기호, 상수 기호, 관계 기호와 자리수는 [[first-order-language|1차 언어]]의 것이고, $L$-논리식, $\mathrm{Frm}_L$, 원자 $L$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, $k$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 유한 연언과 유한 선언은 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, 양화사 깊이 $\operatorname{qr}$은 [[quantifier-depth|양화사 깊이]]의 것이다. 유한집합과 그 원소의 개수 $|\cdot|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique]]의 것이다. 아래에서 $n$, $k$는 $0$ 이상인 정수이다. (1)–(3)에서 $L$은 다음 두 조건을 만족하는 언어이다.

- (유한) $L$은 유한집합이다.
- (상수뿐) $L$의 함수 기호는 모두 상수 기호이다. 함수 기호가 하나도 없어도 된다.

**논리식의 유한집합의 연언과 선언.** $\mathrm{Frm}_L$은 가산이므로([[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]) 단사 $\nu : \mathrm{Frm}_L \to \mathbb{N}$이 있고, 그런 $\nu$ 하나를 정해 둔다. $S$가 $\mathrm{Frm}_L$의 유한 부분집합일 때 그 원소를 $\nu$의 값이 커지는 차례로 늘어놓은 열을 $A_1, \dots, A_l$이라 하고 $\bigwedge S = \bigwedge_{i=1}^{l} A_i$, $\bigvee S = \bigvee_{i=1}^{l} A_i$로 쓴다. $S = \emptyset$이면 $\bigwedge S = \top$, $\bigvee S = \bot$이다.

**특성 논리식.** $k$-논리식인 원자 $L$-논리식 전체의 집합을 $\mathrm{At}_{L,k}$로 쓴다. $\mathrm{Frm}_L$의 부분집합 $\mathrm{Hin}_{n,k}$를 $n$에 대한 재귀([[recursion-theorem|재귀 정리]])로 모든 $k$에서 한꺼번에 정한다. $\mathrm{Hin}_{0,k}$는 $S \subseteq \mathrm{At}_{L,k}$에 대한 논리식
$$
\begin{aligned}
&\textstyle\bigwedge S \\
&\quad \land \textstyle\bigwedge \{\neg B : B \in \mathrm{At}_{L,k} - S\}
\end{aligned}
$$
전체의 집합이고, $\mathrm{Hin}_{n+1,k}$는 $S \subseteq \mathrm{Hin}_{n,k+1}$에 대한 논리식
$$
\begin{aligned}
&\textstyle\bigwedge \{\exists x_{k+1} B : B \in S\} \\
&\quad \land \forall x_{k+1} \textstyle\bigvee S
\end{aligned}
$$
전체의 집합이다. (1)에 의해 여기 나오는 $S$는 모두 유한집합이다. $\mathrm{Hin}_{n,k}$의 원소를 깊이 $n$의 **특성 논리식**(characteristic formula) 또는 힌티카 논리식이라 한다.

다음이 성립한다.

1. (유한하다) $\mathrm{At}_{L,k}$와 $\mathrm{Hin}_{n,k}$는 유한집합이고, $\mathrm{Hin}_{n,k}$의 원소는 깊이가 $n$ 이하인 $k$-논리식이다. 또
   $$
   \begin{gathered}
   |\mathrm{Hin}_{0,k}| \le 2^{|\mathrm{At}_{L,k}|}, \\
   |\mathrm{Hin}_{n+1,k}| \le 2^{|\mathrm{Hin}_{n,k+1}|}
   \end{gathered}
   $$
   이다.
2. (정확히 하나) $\mathfrak{M}$이 정의역이 $D$인 $L$-구조이고 $\vec{a}$가 $D$의 원소의 길이 $k$인 열이면, $\mathfrak{M} \models C[\vec{a}]$인 $C \in \mathrm{Hin}_{n,k}$가 정확히 하나 있다. 이 $C$를 $\operatorname{hin}_n(\mathfrak{M}, \vec{a})$로 쓰고 $\mathfrak{M}$에서 $\vec{a}$의 깊이 $n$의 특성 논리식이라 한다.
3. (같은 특성 논리식) $\mathfrak{M}$, $\mathfrak{M}'$이 정의역이 $D$, $D'$인 $L$-구조이고 $\vec{a}$가 $D$의, $\vec{b}$가 $D'$의 원소의 길이 $k$인 열이라 하자.
   - (i) $\operatorname{hin}_0(\mathfrak{M}, \vec{a}) = \operatorname{hin}_0(\mathfrak{M}', \vec{b})$인 것은 정확히 $\vec{a}$와 $\vec{b}$가 각각 $\mathfrak{M}$과 $\mathfrak{M}'$에서 $\mathrm{At}_{L,k}$의 같은 원소들을 만족시킬 때이다.
   - (ii) $\operatorname{hin}_{n+1}(\mathfrak{M}, \vec{a}) = \operatorname{hin}_{n+1}(\mathfrak{M}', \vec{b})$인 것은 정확히
     $$
     \begin{aligned}
     &\{\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) \\
     &\quad : a \in D\} \\
     &= \{\operatorname{hin}_n(\mathfrak{M}', \vec{b} \frown \langle b \rangle) \\
     &\quad : b \in D'\}
     \end{aligned}
     $$
     일 때이다.
4. (두 가정을 뺄 수 없다) 다음 두 언어에서는 깊이가 $1$인 문장 $E_1, E_2, E_3, \dots$로서, $i \ne j$이면 $E_i$와 $E_j$ 가운데 하나만 참인 구조가 있는 것이 있다.
   - (i) $L = \{R^1_i : i \in \mathbb{N}\}$. 함수 기호가 없고 (유한)을 만족하지 않는다.
   - (ii) $L = \{f^1_1\}$. 유한하고 (상수뿐)을 만족하지 않는다.
:::

:::english
Let $n, k \ge 0$ be integers. In (1)–(3), $L$ is a language such that

- (finite) $L$ is a finite set, and
- (constants only) every function symbol of $L$ is a constant symbol; there may be none.

**Conjunctions and disjunctions of finite sets of formulas.** Since $\mathrm{Frm}_L$ is countable, there is an injection $\nu : \mathrm{Frm}_L \to \mathbb{N}$; we fix one. If $S$ is a finite subset of $\mathrm{Frm}_L$ and $A_1, \dots, A_l$ lists its elements in increasing order of $\nu$, we write $\bigwedge S = \bigwedge_{i=1}^{l} A_i$ and $\bigvee S = \bigvee_{i=1}^{l} A_i$. If $S = \emptyset$, then $\bigwedge S = \top$ and $\bigvee S = \bot$.

**Characteristic formulas.** Let $\mathrm{At}_{L,k}$ be the set of all atomic $L$-formulas that are $k$-formulas. We define subsets $\mathrm{Hin}_{n,k}$ of $\mathrm{Frm}_L$ by recursion on $n$, for all $k$ simultaneously. $\mathrm{Hin}_{0,k}$ is the set of all formulas
$$
\begin{aligned}
&\textstyle\bigwedge S \\
&\quad \land \textstyle\bigwedge \{\neg B : B \in \mathrm{At}_{L,k} - S\}
\end{aligned}
$$
with $S \subseteq \mathrm{At}_{L,k}$, and $\mathrm{Hin}_{n+1,k}$ is the set of all formulas
$$
\begin{aligned}
&\textstyle\bigwedge \{\exists x_{k+1} B : B \in S\} \\
&\quad \land \forall x_{k+1} \textstyle\bigvee S
\end{aligned}
$$
with $S \subseteq \mathrm{Hin}_{n,k+1}$. By (1) all sets $S$ occurring here are finite. The elements of $\mathrm{Hin}_{n,k}$ are called **characteristic formulas**, or Hintikka formulas, of rank $n$.

The following hold.

1. (Finiteness) $\mathrm{At}_{L,k}$ and $\mathrm{Hin}_{n,k}$ are finite, and the elements of $\mathrm{Hin}_{n,k}$ are $k$-formulas of quantifier rank at most $n$. Moreover
   $$
   \begin{gathered}
   |\mathrm{Hin}_{0,k}| \le 2^{|\mathrm{At}_{L,k}|}, \\
   |\mathrm{Hin}_{n+1,k}| \le 2^{|\mathrm{Hin}_{n,k+1}|}.
   \end{gathered}
   $$
2. (Exactly one) If $\mathfrak{M}$ is an $L$-structure with domain $D$ and $\vec{a}$ is a sequence of length $k$ in $D$, there is exactly one $C \in \mathrm{Hin}_{n,k}$ with $\mathfrak{M} \models C[\vec{a}]$. We write $\operatorname{hin}_n(\mathfrak{M}, \vec{a})$ for this $C$ and call it the characteristic formula of rank $n$ of $\vec{a}$ in $\mathfrak{M}$.
3. (Equal characteristic formulas) Let $\mathfrak{M}$ and $\mathfrak{M}'$ be $L$-structures with domains $D$ and $D'$, and let $\vec{a}$ and $\vec{b}$ be sequences of length $k$ in $D$ and $D'$.
   - (i) $\operatorname{hin}_0(\mathfrak{M}, \vec{a}) = \operatorname{hin}_0(\mathfrak{M}', \vec{b})$ if and only if $\vec{a}$ in $\mathfrak{M}$ and $\vec{b}$ in $\mathfrak{M}'$ satisfy the same elements of $\mathrm{At}_{L,k}$.
   - (ii) $\operatorname{hin}_{n+1}(\mathfrak{M}, \vec{a}) = \operatorname{hin}_{n+1}(\mathfrak{M}', \vec{b})$ if and only if
     $$
     \begin{aligned}
     &\{\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) \\
     &\quad : a \in D\} \\
     &= \{\operatorname{hin}_n(\mathfrak{M}', \vec{b} \frown \langle b \rangle) \\
     &\quad : b \in D'\}.
     \end{aligned}
     $$
4. (Neither assumption can be dropped) For each of the following two languages there are sentences $E_1, E_2, E_3, \dots$ of quantifier rank $1$ such that for $i \ne j$ there is a structure in which exactly one of $E_i$ and $E_j$ is true.
   - (i) $L = \{R^1_i : i \in \mathbb{N}\}$, which has no function symbols and does not satisfy (finite).
   - (ii) $L = \{f^1_1\}$, which is finite and does not satisfy (constants only).
:::

## 직관

깊이가 $n$ 이하인 $k$-논리식은 무한히 많습니다. 그러나 그것들이 구조에서 가려낼 수 있는 경우는 유한 가지입니다. 이 항목은 그 경우마다 논리식을 하나씩 적습니다.

깊이가 $0$일 때는 원자 논리식 하나하나에 "예", "아니요"를 적은 표입니다. 언어가 유한하고 항이 변수와 상수뿐이면 원자 논리식이 유한 개이므로 표도 유한 개입니다. 깊이가 하나 커지면 원소를 하나 더 붙여 봅니다. 붙인 뒤에 나오는 낮은 깊이의 표들을 모두 모은 집합 $S$가 새 표입니다. "$S$에 있는 표는 모두 나온다"가 앞부분의 $\exists$들이고, "$S$에 없는 표는 나오지 않는다"가 뒷부분의 $\forall$입니다. 유한집합의 부분집합은 유한 개이므로 표의 개수는 여전히 유한합니다.

두 가정이 하는 일은 하나뿐입니다. 원자 논리식의 개수를 유한하게 묶는 것입니다. 관계 기호가 무한히 많으면 물어볼 것이 끝이 없고, 자리수가 $1$인 함수 기호 하나만 있어도 $f(x_1)$, $f(f(x_1))$, …처럼 항이 끝없이 생깁니다.

## 증명

:::idea
원소의 열이 특성 논리식을 만족시키는지를 집합 $S$에 관한 말로 바꾼다. 깊이 $0$에서는 $S$가 참인 원자 논리식의 집합과 같다는 말이고, 깊이 $n + 1$에서는 원소를 하나 더 붙인 열들의 깊이 $n$의 특성 논리식 전체와 같다는 말이다. 그런 $S$는 하나뿐이다.
:::

:::hint
$\bigwedge S \land \bigwedge \{\neg B : B \in \mathrm{At}_{L,k} - S\}$가 $\vec{a}$에서 성립하면 $S$는 어떤 집합이어야 하는가?
:::

:::hint
$\forall x_{k+1} \bigvee S$가 $\vec{a}$에서 성립한다는 것과, 깊이 $n$에서 "정확히 하나"를 함께 쓰면 $\{\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) : a \in D\}$와 $S$ 사이에 어떤 포함관계가 나오는가?
:::

:::proof
**(1)** $S$의 원소를 $\nu$의 값이 커지는 차례로 늘어놓는 방법은 하나뿐이다. $\nu(A)$가 가장 작은 $A$를 떼어 내는 일을 되풀이하면 된다([[well-ordering-principle|정렬 원리]]). (상수뿐)에 의해 $L$-항은 변수 하나이거나 상수 기호 하나이다([[term-and-first-order-formula|항과 1차 논리식]]의 (3)). $L$의 상수 기호의 개수를 $c$라 하면 나오는 변수가 $x_1, \dots, x_k$ 가운데 있는 $L$-항은 $k + c$개이다. 원자 $L$-논리식에 나오는 변수는 모두 자유변수이므로([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)), $\mathrm{At}_{L,k}$의 원소는 $\bot$이거나 이 항들로 만든 $t_1 \doteq t_2$, $R t_1 \dots t_r$이다. (유한)에 의해 관계 기호 $R$이 유한 개이고, 유한집합의 원소의 길이 $r$인 열은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) $\mathrm{At}_{L,k}$는 유한집합이다.

나머지는 $n$에 대한 [[mathematical-induction|귀납법]]으로 모든 $k$에서 한꺼번에 보인다. 유한집합 $X$의 부분집합은 $2^{|X|}$개이고(함수의 개수와 멱집합의 원소의 개수의 (5)의 (ii)), $\mathrm{Hin}_{0,k}$는 $\mathrm{At}_{L,k}$의 부분집합 $S$마다, $\mathrm{Hin}_{n+1,k}$는 $\mathrm{Hin}_{n,k+1}$의 부분집합 $S$마다 논리식을 하나씩 대응시킨 상이다. [[image-of-finite-set|유한집합의 상]]은 유한집합이고 원소의 개수가 늘지 않으므로 두 부등식이 나온다. [[formula-with-parameters|원소를 넣은 논리식]]의 (8)과 (2)에 의해 적은 논리식은 $k$-논리식이다. [[quantifier-depth|양화사 깊이]]의 (2)의 (i)에 의해 깊이는, $n = 0$이면 $0$이고, 다음 단계에서는 $S$의 원소의 깊이가 $n$ 이하이므로 $n + 1$ 이하이다.

**(2)** $n$에 대한 귀납법으로 모든 $k$, $\mathfrak{M}$, $\vec{a}$에서 한꺼번에 보인다. $n = 0$이라 하자. $S \subseteq \mathrm{At}_{L,k}$에 대한 논리식이 $\vec{a}$에서 성립하는 것은, 원소를 넣은 논리식의 (2)와 (8)에 의해 정확히 $S$의 원소는 모두 성립하고 $\mathrm{At}_{L,k} - S$의 원소는 하나도 성립하지 않을 때, 곧
$$
S = \{B \in \mathrm{At}_{L,k} : \mathfrak{M} \models B[\vec{a}]\}
$$
일 때이다. 이런 $S$가 있고 하나뿐이므로 성립하는 특성 논리식도 있고 하나뿐이다.

$n$에서 성립한다고 하고 $S \subseteq \mathrm{Hin}_{n,k+1}$이라 하자. $a \in D$이고 $B \in \mathrm{Hin}_{n,k+1}$이면, 귀납 가정에 의해 $\mathfrak{M} \models B[\vec{a}, a]$인 것은 정확히 $B = \operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle)$일 때이다. $S_0 = \{\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) : a \in D\}$로 두자. $\bigwedge \{\exists x_{k+1} B : B \in S\}$가 $\vec{a}$에서 성립하는 것은 정확히 $S$의 모든 원소가 어떤 $a$에서의 $\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle)$일 때, 곧 $S \subseteq S_0$일 때이다. $\forall x_{k+1} \bigvee S$가 $\vec{a}$에서 성립하는 것은 정확히 모든 $a \in D$에서 $\operatorname{hin}_n(\mathfrak{M}, \vec{a} \frown \langle a \rangle) \in S$일 때, 곧 $S_0 \subseteq S$일 때이다. 따라서 $S$에 대한 논리식이 $\vec{a}$에서 성립하는 것은 정확히 $S = S_0$일 때이고, 성립하는 특성 논리식은 있고 하나뿐이다.

**(3)** (i) (2)의 증명에 의해 $\operatorname{hin}_0(\mathfrak{M}, \vec{a})$는 집합 $\{B \in \mathrm{At}_{L,k} : \mathfrak{M} \models B[\vec{a}]\}$에 대한 논리식이므로, 두 집합이 같으면 두 특성 논리식이 같다. 거꾸로 두 특성 논리식이 같은 논리식 $C$라 하고 $C$가 $S$에 대한 논리식이라 하자. $C$는 $\mathfrak{M}$의 $\vec{a}$와 $\mathfrak{M}'$의 $\vec{b}$에서 모두 성립하므로, (2)의 증명에 의해 $S$는 두 열 각각이 만족시키는 $\mathrm{At}_{L,k}$의 원소 전체와 같다. (ii)는 (i)에서 $\mathrm{At}_{L,k}$의 원소의 집합을 (2)의 증명의 $S_0$으로 바꾼 것이다.

**(4)** 자유변수가 없으므로 아래의 논리식은 문장이고, 깊이는 $1$이다. (i) $E_i = \exists x_1\, R^1_i x_1$로 두자. $i \ne j$이면, 정의역이 $\{1\}$이고 $R^1_i$의 해석이 $\{\langle 1 \rangle\}$, 나머지 관계 기호의 해석이 $\emptyset$인 구조에서 $E_i$는 참이고 $E_j$는 거짓이다.

(ii) $t_0 = x_1$, $t_{i+1} = f^1_1 t_i$로 두고 $E_i = \exists x_1\, t_i \doteq x_1$로 두자. $i < j$라 하자. 정의역이 $\{1, \dots, j\}$이고 $f^1_1$의 해석이 $u < j$를 $u + 1$로, $j$를 $1$로 보내는 함수인 구조를 생각한다. 이 함수를 $i$번 되풀이하면 $u$는 $u + i \le j$이면 $u + i$로, 아니면 $u + i - j$로 간다($1 \le i \le j$). $1 \le i < j$이면 두 값 모두 $u$가 아니므로 $E_i$는 거짓이고, $i = j$이면 $u + j - j = u$이므로 $E_j$는 참이다.
:::

## 예시와 반례

:::example[빈 언어의 깊이 1인 특성 논리식]
$L = \emptyset$이면 $\mathrm{At}_{L,1} = \{\bot, x_1 \doteq x_1\}$이고 $\mathrm{Hin}_{0,1}$의 논리식은 $4$개입니다. 이 가운데 어떤 원소에서든 성립하는 것은 $S = \{x_1 \doteq x_1\}$에 대한 것 하나이고 나머지 셋은 어디에서도 성립하지 않습니다. 그래서 $\mathrm{Hin}_{1,0}$의 $16$개 가운데 구조에서 참이 될 수 있는 것은 하나뿐입니다. 빈 언어의 깊이 $1$ 이하인 문장은 두 구조를 구별하지 못한다는 뜻입니다.
:::

:::example[그래프에서 꼭짓점 하나의 깊이 1인 특성 논리식]
그래프의 언어에서 꼭짓점 $a$에 원소 $b$를 하나 더 붙이면, 생기는 깊이 $0$의 특성 논리식은 $b = a$인 것, $b$가 $a$와 인접하는 것, $b \ne a$이고 인접하지 않는 것의 세 가지입니다. 첫째는 늘 나오므로 $\operatorname{hin}_1$은 뒤의 둘이 나오는지로 정해지고, 꼭짓점의 경우는 네 가지입니다. 꼭짓점이 하나뿐인 그래프의 꼭짓점, 다른 모든 꼭짓점과 인접한 것, 이웃이 없는 것, 이웃도 있고 이웃이 아닌 다른 꼭짓점도 있는 것입니다.
:::

:::counterexample[모형이 없는 특성 논리식]
$S = \emptyset$이면 깊이 $n + 1$의 특성 논리식은 $\top \land \forall x_{k+1} \bot$이고, 정의역이 공집합이 아니므로 어느 구조에서도 성립하지 않습니다. $\bot \in S$인 깊이 $0$의 것도 그렇습니다. 그래서 (1)의 개수의 상한은 실제로 나타나는 경우의 수보다 클 수 있습니다. (2)는 구조와 열을 먼저 주고 특성 논리식을 찾는 말이고, 특성 논리식마다 모형이 있다는 말이 아닙니다.
:::

:::counterexample[상수 기호가 무한히 많은 언어]
함수 기호가 상수 기호뿐이어도 $L$이 유한하지 않으면 원자 논리식이 무한히 많을 수 있습니다. 서로 다른 상수 기호 $c_0, c_1, c_2, \dots$로 된 언어에서 $c_0 \doteq c_i$ ($i \ge 1$)는 깊이가 $0$인 문장이고, 서로 다른 $i$, $j$에서 $c_0$과 $c_i$만 같은 원소로 해석하고 나머지는 모두 다른 원소로 해석하면 둘 가운데 하나만 참입니다.
:::

## 확인 질문

:::check[$\mathrm{Hin}_{n+1,k}$의 정의에서 $\forall x_{k+1} \bigvee S$를 빼면 (2)의 어느 부분이 깨지는가?]
유일성이 깨집니다. 앞부분만 있으면 $S \subseteq S_0$인 모든 $S$에 대한 논리식이 성립합니다. 예컨대 $S = \emptyset$에 대한 것은 언제나 참이 됩니다.
:::

:::check[$\nu$를 다른 단사로 바꾸면 무엇이 달라지는가?]
논리식을 이어 놓는 차례가 달라져 $\mathrm{Hin}_{n,k}$의 원소가 기호열로서 달라질 수 있습니다. 집합 $S$에 대한 논리식이 언제 성립하는지는 차례와 관계가 없으므로 (1)–(3)은 그대로입니다.
:::

:::check[(4)의 (ii)에서 $E_i$와 $E_j$를 가르는 구조로 원소가 $j$개인 것을 쓴 까닭은?]
원소 $j$개를 한 바퀴 도는 함수는 $j$번 되풀이해야 처음으로 제자리에 돌아옵니다. $i < j$이면 어떤 원소도 $i$번 만에 돌아오지 않습니다. $j$와 $i$의 구실을 바꾸어 원소가 $i$개인 것을 쓰면, $j$가 $i$의 배수일 때 두 문장이 모두 참이 되어 가르지 못합니다.
:::
