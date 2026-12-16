---
title: 규칙에 대해 닫힌 가장 작은 부분집합
title_en: Closure of a Set under Rules and Operations
aliases: [규칙에 대한 닫힘, 연산에 대한 닫힘, 귀납적 정의, 형성열, inductive definition, closure under operations, formation sequence]
kind: definition
field: logic-foundations
msc: ["03E20", "03B70"]
level: intro
summary: 집합 X 위의 규칙은 X 위의 기호열(전제)과 X 의 원소(결론)의 순서쌍이다. 규칙의 집합 R 과 X 의 부분집합 B 에 대해, B 를 포함하고 R 에 대해 닫힌 부분집합 전체의 교집합을 R 에 대한 B 의 닫힘이라 한다. 이것은 그런 부분집합 가운데 가장 작고, 그 위에서 귀납법을 쓸 수 있으며, 원소마다 B 에서 시작해 규칙을 차례로 적용해 가는 형성열이 있는 것과 같다. 여러 자리 연산의 족과 함수 하나는 그 특수한 경우이다.
requires: [string-of-symbols, closure-under-a-function, set, subset, cartesian-product, power-set, function, image-and-preimage, family-of-sets, even-and-odd, mathematical-induction, strong-induction]
sources:
  - ref: open-logic-project-text
    loc: "Introduction 절(Inductive Definitions and Proofs), closed 와 preserved 의 Definition, 그 뒤의 설명과 Definition Induction on formulas, content/sets-functions-relations/inductive-defs-proofs/introduction.tex:27–61, 87–105; Formation Sequences 절, Definition Formation sequences for formulas 와 그 뒤의 Example, Proposition, Lemma, Theorem, content/propositional-logic/syntax-and-semantics/formation-sequences.tex:20–151"
    checked: original
    note: "출처는 집합 S 가 함수 f 에 대해 닫혀 있다는 것을 'x ∈ S 이면 f(x) ∈ S' 로 정의하고(introduction.tex:27–30), 성질이 함수에 대해 보존된다는 것을 정의하며(40–44행), 짝수라는 성질이 f(x) = x + 2 에 대해 보존된다는 예를 든다(46–50행). 예시 '짝수 만들기'가 같은 함수를 다룬다. 출처는 논리식을 원자 논리식에서 '논리식을 만드는 함수'로 얻는 것으로 설명하고(87–99행) 논리식에 대한 귀납 원리를 원자 논리식이 성질을 갖고 그 함수들이 성질을 보존하면 모든 논리식이 성질을 갖는다고 적는다(101–105행). 이 항목은 여러 자리 연산의 족을 규칙의 집합 R_o 로 바꾸어 닫힘 Clo_R(B) 를 교집합으로 정의하고, 그 귀납 원리를 (4)에서 증명했다. 출처의 귀납 원리는 'Definition' 블록에 놓여 있다. 형성열은 출처에서 명제 논리식에 대해 정의된다(formation-sequences.tex:20–34). 출처의 형성열은 ⟨A₀, …, A_n⟩ 으로 0 부터 번호를 매기고 마지막 항이 A 인 것을 A 의 형성열이라 한다. 이 항목은 1 부터 번호를 매기고, 형성열을 일반 규칙에 대해 정의해 마지막 항과 떼어 정의했으며, 마지막 항이 x 인 것을 x 의 형성열이라 한다. 출처의 Example(36–61행)은 형성열에 쓸데없는 항('junk')이 들어 있을 수 있다는 것을 보이고, 예시 '원소 여섯 개인 집합 위의 규칙'의 형성열 ⟨6, 1, 2, 2, 5⟩ 가 같은 현상을 보인다. 이 항목의 (9)(ii)는 출처 Lemma fseq-init(103–112행, 증명은 Exercise 로 남긴다)이고, (9)(v)의 첫 문장은 출처 Proposition formed(63–95행)와 Theorem fseq-frm-equiv(114–151행)를 일반 규칙으로 옮긴 것이다. 출처는 그 두 증명을 각각 논리식에 대한 귀납과 형성열의 길이에 대한 강한 귀납으로 한다. 이 항목도 같은 두 길로 증명했다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
기호열, $X^*$, 길이, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$, 앞부분, "나온다"는 [[string-of-symbols|기호열]]의 것이고, $\operatorname{Clo}_f(B)$는 [[closure-under-a-function|함수에 대해 닫힌 가장 작은 부분집합]]의 것이다. 집합족과 그 교집합은 [[family-of-sets|집합족]]의 것이다. 아래에서 $X$는 집합이다. $S \subseteq X$이면 기호열의 (9)에 의해 $S^* \subseteq X^*$이고, $S^*$는 나오는 기호가 모두 $S$의 원소인 $X$ 위의 기호열 전체이다.

**규칙.** $X^* \times X$의 원소 $(s, y)$를 **$X$ 위의 규칙**(rule)이라 하고, $s$에 나오는 원소를 그 규칙의 **전제**, $y$를 그 규칙의 **결론**이라 한다. $s = \varepsilon$인 규칙은 전제가 없는 규칙이다. 아래에서 $R$은 $X$ 위의 규칙의 집합, 곧 $X^* \times X$의 부분집합이다.

**닫혀 있다.** $X$의 부분집합 $S$가 **$R$에 대해 닫혀 있다**(closed under $R$)는 것은 $(s, y) \in R$이고 $s \in S^*$이면 $y \in S$라는 것이다. 곧 전제가 모두 $S$에 드는 규칙의 결론은 $S$에 든다.

**닫힘.** $B \subseteq X$일 때 $B$를 포함하고 $R$에 대해 닫힌 $X$의 부분집합 전체의 교집합
$$
\begin{aligned}
\operatorname{Clo}_R(B) = \bigcap \{&S \in \mathscr{P}(X) : \\
&B \subseteq S,\ S \text{가 } R \text{에} \\
&\text{대해 닫혀 있다}\}
\end{aligned}
$$
를 **$R$에 대한 $B$의 닫힘**(closure)이라 한다. $X$ 자신이 이 집합족의 원소이다.

**형성열.** $X$ 위의 기호열 $\sigma$가 **$(R, B)$-형성열**(formation sequence)이라는 것은 $1 \le i \le \operatorname{len}(\sigma)$인 모든 $i$에서 $\sigma(i) \in B$이거나, $(s, \sigma(i)) \in R$이고 $s$에 나오는 원소가 모두 $\sigma|_{i-1}$에 나오는 $s$가 있다는 것이다. 길이가 $1$ 이상이고 마지막 항 $\sigma(\operatorname{len}(\sigma))$가 $x$인 $(R, B)$-형성열을 **$x$의 $(R, B)$-형성열**이라 한다.

다음이 성립한다. 아래에서 $K = \operatorname{Clo}_R(B)$이다.

1. $B \subseteq K \subseteq X$이다.
2. $K$는 $R$에 대해 닫혀 있다.
3. (가장 작다) $T \subseteq X$가 $R$에 대해 닫혀 있고 $B \subseteq T$이면 $K \subseteq T$이다. $K$는 $B$를 포함하고 $R$에 대해 닫혀 있으며 그런 모든 부분집합의 부분집합인 $X$의 부분집합으로서 하나뿐이다.
4. (귀납 원리) $T \subseteq X$가 다음 두 조건을 만족하면 $K \subseteq T$이다.
   - (a) $B \subseteq T$이다.
   - (b) $(s, y) \in R$이고 $s \in (K \cap T)^*$이면 $y \in T$이다.
5. (거꾸로 읽기) $K$의 원소는 $B$의 원소이거나 전제가 모두 $K$에 드는 규칙의 결론이다. 곧
   $$
   \begin{aligned}
   K = B \cup \{&y \in X : (s, y) \in R \text{인} \\
   &s \in K^* \text{가 있다}\}
   \end{aligned}
   $$
   이다.
6. (단조와 멱등) $B \subseteq B' \subseteq X$이면 $\operatorname{Clo}_R(B) \subseteq \operatorname{Clo}_R(B')$이다. $R \subseteq R'$이면 $\operatorname{Clo}_R(B) \subseteq \operatorname{Clo}_{R'}(B)$이다. $\operatorname{Clo}_R(K) = K$이다. $R$에 전제가 없는 규칙이 없으면 $\operatorname{Clo}_R(\emptyset) = \emptyset$이다.
7. (연산의 족) $\Lambda$가 집합이고, $\Lambda$의 원소 $\ell$마다 $0$ 이상인 정수 $n_\ell$이 함수 $\ell \in \Lambda$에서의 값으로 정해져 있으며, $D = \{(\ell, s) \in \Lambda \times X^* : \operatorname{len}(s) = n_\ell\}$에서 $X$로의 함수 $o$가 주어져 있다고 하자. $o(\ell, s)$를 $o_\ell(s)$로 쓰고 $o_\ell$을 **$n_\ell$자리 연산**이라 한다. 규칙의 집합
   $$
   \begin{aligned}
   R_o = \{&(s, y) \in X^* \times X : \\
   &\text{어떤 } \ell \in \Lambda \text{에서} \\
   &\operatorname{len}(s) = n_\ell,\ y = o_\ell(s)\}
   \end{aligned}
   $$
   에 대하여, $S \subseteq X$가 $R_o$에 대해 닫혀 있는 것은 정확히 모든 $\ell \in \Lambda$와 $S$ 위의 길이 $n_\ell$인 모든 기호열 $s$에서 $o_\ell(s) \in S$일 때이다. 이때 $S$가 **연산 $o$에 대해 닫혀 있다**고 하고, $\operatorname{Clo}_{R_o}(B)$를 **연산 $o$에 대한 $B$의 닫힘**이라 한다. $n_\ell = 0$이면 $o_\ell(\varepsilon)$은 $\operatorname{Clo}_{R_o}(B)$의 원소이다.
8. (함수 하나) $f : X \to X$가 함수이고 $R_f = \{(\langle x \rangle, f(x)) : x \in X\}$이면, $S \subseteq X$가 $R_f$에 대해 닫혀 있는 것은 정확히 $f(S) \subseteq S$일 때이고 $\operatorname{Clo}_{R_f}(B) = \operatorname{Clo}_f(B)$이다.
9. (형성열) 아래의 형성열은 모두 $(R, B)$-형성열이다.
   - (i) $\varepsilon$은 형성열이고, $b \in B$이면 $\langle b \rangle$는 형성열이다.
   - (ii) 형성열의 앞부분은 형성열이다.
   - (iii) $\sigma$와 $\tau$가 형성열이면 $\sigma \frown \tau$는 형성열이다. $\sigma$가 형성열이고 $(s, y) \in R$이며 $s$에 나오는 원소가 모두 $\sigma$에 나오면 $\sigma \frown \langle y \rangle$는 형성열이다.
   - (iv) 형성열에 나오는 원소는 모두 $K$의 원소이다.
   - (v) $x \in X$가 $K$의 원소인 것은 정확히 $x$의 형성열이 있을 때이다. 또 $s \in K^*$이면 $s$에 나오는 원소가 모두 나오는 형성열이 있다.
:::

:::english
Strings, $X^*$, length, the empty string $\varepsilon$, $\langle \dots \rangle$, concatenation $\frown$, prefixes and "occurs" are as in "string of symbols", and $\operatorname{Clo}_f(B)$ is as in "the smallest subset closed under a function". Families of sets and their intersections are as in "family of sets". Below, $X$ is a set. If $S \subseteq X$, then by (9) of "string of symbols" $S^* \subseteq X^*$, and $S^*$ is the set of strings over $X$ all of whose occurring symbols lie in $S$.

**Rules.** An element $(s, y)$ of $X^* \times X$ is called a **rule on $X$**; the elements occurring in $s$ are its **premises** and $y$ is its **conclusion**. A rule with $s = \varepsilon$ is a rule without premises. Below, $R$ is a set of rules on $X$, that is, a subset of $X^* \times X$.

**Closed.** A subset $S$ of $X$ is **closed under $R$** if $(s, y) \in R$ and $s \in S^*$ imply $y \in S$; that is, the conclusion of every rule whose premises all lie in $S$ lies in $S$.

**Closure.** For $B \subseteq X$, the intersection $\operatorname{Clo}_R(B) = \bigcap \{S \in \mathscr{P}(X) : B \subseteq S,\ S \text{ is closed under } R\}$ of all subsets of $X$ that contain $B$ and are closed under $R$ is called the **closure** of $B$ under $R$. $X$ itself belongs to this family.

**Formation sequences.** A string $\sigma$ over $X$ is an **$(R, B)$-formation sequence** if for every $1 \le i \le \operatorname{len}(\sigma)$, either $\sigma(i) \in B$, or there is $s$ with $(s, \sigma(i)) \in R$ such that every element occurring in $s$ occurs in $\sigma|_{i-1}$. An $(R, B)$-formation sequence of length at least $1$ whose last term $\sigma(\operatorname{len}(\sigma))$ is $x$ is called an **$(R, B)$-formation sequence for $x$**.

The following hold. Below, $K = \operatorname{Clo}_R(B)$.

1. $B \subseteq K \subseteq X$.
2. $K$ is closed under $R$.
3. (Smallest) If $T \subseteq X$ is closed under $R$ and $B \subseteq T$, then $K \subseteq T$. $K$ is the unique subset of $X$ that contains $B$, is closed under $R$, and is a subset of every such subset.
4. (Induction principle) If $T \subseteq X$ satisfies the following two conditions, then $K \subseteq T$.
   - (a) $B \subseteq T$.
   - (b) If $(s, y) \in R$ and $s \in (K \cap T)^*$, then $y \in T$.
5. (Reading backwards) Every element of $K$ is an element of $B$ or the conclusion of a rule whose premises all lie in $K$; that is, $K = B \cup \{y \in X : (s, y) \in R \text{ for some } s \in K^*\}$.
6. (Monotonicity and idempotence) If $B \subseteq B' \subseteq X$, then $\operatorname{Clo}_R(B) \subseteq \operatorname{Clo}_R(B')$. If $R \subseteq R'$, then $\operatorname{Clo}_R(B) \subseteq \operatorname{Clo}_{R'}(B)$. $\operatorname{Clo}_R(K) = K$. If $R$ has no rule without premises, then $\operatorname{Clo}_R(\emptyset) = \emptyset$.
7. (Families of operations) Let $\Lambda$ be a set, let an integer $n_\ell \ge 0$ be given for each $\ell \in \Lambda$ as the value of a function at $\ell$, and let $o$ be a function from $D = \{(\ell, s) \in \Lambda \times X^* : \operatorname{len}(s) = n_\ell\}$ to $X$. We write $o_\ell(s)$ for $o(\ell, s)$ and call $o_\ell$ an **$n_\ell$-ary operation**. For the set of rules $R_o = \{(s, y) \in X^* \times X : \operatorname{len}(s) = n_\ell,\ y = o_\ell(s) \text{ for some } \ell \in \Lambda\}$, a subset $S \subseteq X$ is closed under $R_o$ exactly when $o_\ell(s) \in S$ for every $\ell \in \Lambda$ and every string $s$ of length $n_\ell$ over $S$. In that case we say $S$ is **closed under the operations $o$**, and call $\operatorname{Clo}_{R_o}(B)$ the **closure of $B$ under the operations $o$**. If $n_\ell = 0$, then $o_\ell(\varepsilon)$ is an element of $\operatorname{Clo}_{R_o}(B)$.
8. (A single function) If $f : X \to X$ is a function and $R_f = \{(\langle x \rangle, f(x)) : x \in X\}$, then $S \subseteq X$ is closed under $R_f$ exactly when $f(S) \subseteq S$, and $\operatorname{Clo}_{R_f}(B) = \operatorname{Clo}_f(B)$.
9. (Formation sequences) All formation sequences below are $(R, B)$-formation sequences.
   - (i) $\varepsilon$ is a formation sequence, and if $b \in B$ then $\langle b \rangle$ is a formation sequence.
   - (ii) Every prefix of a formation sequence is a formation sequence.
   - (iii) If $\sigma$ and $\tau$ are formation sequences, then $\sigma \frown \tau$ is a formation sequence. If $\sigma$ is a formation sequence, $(s, y) \in R$, and every element occurring in $s$ occurs in $\sigma$, then $\sigma \frown \langle y \rangle$ is a formation sequence.
   - (iv) Every element occurring in a formation sequence is an element of $K$.
   - (v) An element $x \in X$ is in $K$ exactly when there is a formation sequence for $x$. Moreover, if $s \in K^*$, there is a formation sequence in which every element occurring in $s$ occurs.
:::

## 직관

"$0$은 짝수이고, $x$가 짝수이면 $x + 2$도 짝수이다. 이렇게 얻는 것만 짝수이다." 같은 정의를 귀납적 정의라고 합니다. 마지막 문장 "이렇게 얻는 것만"을 집합으로 정확히 하는 방법이 이 항목의 닫힘입니다. 출발점 $B$를 포함하고 규칙을 적용해도 밖으로 나가지 않는 부분집합 가운데 가장 작은 것, 곧 그런 부분집합 전체의 교집합을 잡습니다.

[[closure-under-a-function|함수에 대해 닫힌 가장 작은 부분집합]]은 규칙이 "원소 하나에서 원소 하나를 만든다"는 꼴일 때입니다((8)). 논리식은 두 논리식에서 새 논리식을 만들기도 하므로 전제가 여럿인 규칙이 필요하고, 전제를 기호열로 적습니다. 전제가 없는 규칙은 "이것은 무조건 들어간다"는 뜻이어서, 출발점 $B$에 넣는 것과 같은 일을 합니다.

교집합으로 정의하면 "가장 작다"는 것이 바로 나오고, 그래서 귀납 원리 (4)가 성립합니다. 출발점이 성질을 갖고 규칙이 성질을 지키면, 성질을 갖는 원소 전체가 닫혀 있으므로 닫힘이 그 안에 듭니다. (b)에서 전제가 $K$에도 든다고 가정해도 되는 것은 $K \cap T$에 이 논법을 쓰기 때문입니다.

교집합은 위에서 내려다보는 정의입니다. 아래에서 쌓아 올리는 그림은 형성열입니다. 출발점의 원소나, 이미 적은 원소들만 전제로 쓰는 규칙의 결론을 하나씩 적어 나간 목록입니다. (9)(v)는 두 그림이 같은 집합을 준다는 것입니다.

## 성질의 증명

:::proof
$\mathcal{K} = \{S \in \mathscr{P}(X) : B \subseteq S,\ S \text{가 } R \text{에 대해 닫혀 있다}\}$라 하자. $X$는 $\mathcal{K}$의 원소이다($B \subseteq X$이고 결론은 모두 $X$의 원소이다). 기호열에 관한 사실은 [[string-of-symbols|기호열]]의 번호로 인용한다.

**(1)** $\mathcal{K}$의 모든 원소가 $B$를 포함하므로 [[family-of-sets|집합족]]의 (2)(ii)에 의해 $B \subseteq K$이다. $K$는 $X$의 집합족의 교집합이므로 $X$의 부분집합이다.

**(2)** $(s, y) \in R$이고 $s \in K^*$라 하자. $S \in \mathcal{K}$이면 집합족의 (1)에 의해 $K \subseteq S$이므로 $s$에 나오는 원소는 모두 $S$에 든다. 곧 $s \in S^*$이고, $S$가 닫혀 있으므로 $y \in S$이다. $S$가 $\mathcal{K}$의 아무 원소였고 $y \in X$이므로 $y \in K$이다.

**(3)** $T \in \mathcal{K}$이므로 집합족의 (1)에 의해 $K \subseteq T$이다. $U$가 $B$를 포함하고 닫혀 있으며 그런 모든 부분집합의 부분집합이면, (1), (2)에 의해 $K$가 그런 부분집합이므로 $U \subseteq K$이고, 방금 보인 것에 의해 $K \subseteq U$이다.

**(4)** $T' = K \cap T$라 하자. (1)과 (a)에 의해 $B \subseteq T'$이다. $(s, y) \in R$이고 $s \in T'^*$이면, $T' \subseteq K$이므로 $s \in K^*$이고 (2)에 의해 $y \in K$이며, (b)에 의해 $y \in T$이다. 따라서 $T'$은 닫혀 있고 (3)에 의해 $K \subseteq T' \subseteq T$이다.

**(5)** 오른쪽을 $K'$이라 하자. (1)에 의해 $B \subseteq K$이고 (2)에 의해 전제가 모두 $K$에 드는 규칙의 결론은 $K$에 들므로 $K' \subseteq K$이다. 거꾸로 $K'$은 $B$를 포함하고, $(s, y) \in R$이고 $s \in K'^*$이면 $K' \subseteq K$이므로 $s \in K^*$이고 정의에 의해 $y \in K'$이다. 곧 $K'$은 닫혀 있으므로 (3)에 의해 $K \subseteq K'$이다.

**(6)** $\operatorname{Clo}_R(B')$는 (1), (2)에 의해 $B$를 포함하고 닫혀 있으므로 (3)에 의해 $\operatorname{Clo}_R(B)$를 포함한다. $R \subseteq R'$이면 $R'$에 대해 닫힌 집합은 $R$에 대해서도 닫혀 있으므로 $\operatorname{Clo}_{R'}(B)$는 $B$를 포함하고 $R$에 대해 닫혀 있고, (3)에 의해 $\operatorname{Clo}_R(B)$를 포함한다. $K$는 $K$를 포함하고 닫혀 있으므로 (3)에 의해 $\operatorname{Clo}_R(K) \subseteq K$이고, (1)에 의해 $K \subseteq \operatorname{Clo}_R(K)$이다. 마지막으로 $n \ge 1$이면 공집합이 아닌 $\{1, \dots, n\}$에서 $\emptyset$으로의 함수가 없으므로 $\emptyset^* = \{\varepsilon\}$이다. 전제가 없는 규칙이 없으면 $s \in \emptyset^*$인 규칙 $(s, y) \in R$이 없으므로 $\emptyset$은 닫혀 있고, (3)에 의해 $\operatorname{Clo}_R(\emptyset) \subseteq \emptyset$이다.

**(7)** $(s, y) \in R_o$이고 $s \in S^*$이면 어떤 $\ell$에서 $s$는 $S$ 위의 길이 $n_\ell$인 기호열이고 $y = o_\ell(s)$이다. 거꾸로 $s$가 $S$ 위의 길이 $n_\ell$인 기호열이면 $(s, o_\ell(s)) \in R_o$이고 $s \in S^*$이다. 따라서 두 조건은 같다. $n_\ell = 0$이면 기호열의 (1)에 의해 길이 $0$인 기호열은 $\varepsilon$뿐이고, $\varepsilon \in K^*$이며 $(\varepsilon, o_\ell(\varepsilon)) \in R_o$이므로 (2)에 의해 $o_\ell(\varepsilon) \in K$이다.

**(8)** 기호열의 (6)에 의해 $\langle x \rangle \in S^*$인 것은 정확히 $x \in S$일 때이다. 따라서 $S$가 $R_f$에 대해 닫혀 있는 것은 정확히 모든 $x \in S$에서 $f(x) \in S$일 때, 곧 $f(S) \subseteq S$일 때이다([[image-and-preimage|상]]). 두 닫힘은 같은 집합족의 교집합이므로 같다.

**(9)** (i) $\varepsilon$에는 조건을 따질 자리가 없다. $\langle b \rangle$의 하나뿐인 자리에서 값이 $b \in B$이다.

(ii) $\sigma$가 형성열이고 $k \le \operatorname{len}(\sigma)$이면 $i \le k$에서 $(\sigma|_k)(i) = \sigma(i)$이고 $(\sigma|_k)|_{i-1} = \sigma|_{i-1}$이므로 $\sigma|_k$의 각 자리에서 조건이 그대로 성립한다. 기호열의 (5)(i)에 의해 앞부분은 이런 $\sigma|_k$이다.

(iii) $n = \operatorname{len}(\sigma)$라 하자. $i \le n$이면 $(\sigma \frown \tau)(i) = \sigma(i)$이고 $(\sigma \frown \tau)|_{i-1} = \sigma|_{i-1}$이므로 조건이 성립한다. $i = n + j > n$이면 값은 $\tau(j)$이고, $\tau(j) \in B$이거나 전제가 모두 $\tau|_{j-1}$에 나오는 규칙 $(s, \tau(j))$가 있다. $\tau|_{j-1}$에 나오는 원소는 $(\sigma \frown \tau)|_{i-1} = \sigma \frown (\tau|_{j-1})$에 나오므로(기호열의 (6)) 조건이 성립한다. 둘째 문장도 같다. 마지막 자리 $n + 1$에서 값이 $y$이고 $s$에 나오는 원소가 모두 $(\sigma \frown \langle y \rangle)|_n = \sigma$에 나온다.

(iv) $\sigma$가 형성열일 때 "$i \le \operatorname{len}(\sigma)$이면 $\sigma(i) \in K$"를 $i$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $\sigma(i) \in B$이면 (1)에 의해 $\sigma(i) \in K$이다. 그렇지 않으면 $(s, \sigma(i)) \in R$이고 $s$에 나오는 원소가 모두 어떤 $j < i$의 $\sigma(j)$인 $s$가 있다. 귀납 가정에 의해 그 원소들은 $K$에 들므로 $s \in K^*$이고 (2)에 의해 $\sigma(i) \in K$이다.

(v) $T$를 어떤 형성열에 나오는 $X$의 원소 전체의 집합이라 하자. 먼저 "길이가 $n$인 $s \in T^*$마다 $s$에 나오는 원소가 모두 나오는 형성열이 있다"를 $n \ge 0$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $\varepsilon$이 그런 형성열이다. 길이가 $n + 1$인 $s$는 $s' \frown \langle a \rangle$(기호열의 (4)(i))이다. 귀납 가정에 의해 $s'$에 나오는 원소가 모두 나오는 형성열 $\sigma'$이 있고, $a \in T$이므로 $a$가 나오는 형성열 $\tau$가 있다. (iii)에 의해 $\sigma' \frown \tau$는 형성열이고, 기호열의 (6)에 의해 $s$에 나오는 원소가 모두 여기에 나온다.

이제 (4)로 $K \subseteq T$를 보인다. (a): $b \in B$이면 $\langle b \rangle$가 형성열이다. (b): $(s, y) \in R$이고 $s \in (K \cap T)^*$이면 $s \in T^*$이므로 방금 보인 것에 의해 $s$에 나오는 원소가 모두 나오는 형성열 $\sigma$가 있고, (iii)에 의해 $\sigma \frown \langle y \rangle$는 $y$가 나오는 형성열이다. 따라서 $K \subseteq T$이다.

$x \in K$이면 $x \in T$이므로 $\sigma(i) = x$인 형성열 $\sigma$와 $i$가 있고, (ii)에 의해 $\sigma|_i$는 $x$의 형성열이다. 거꾸로 $x$의 형성열이 있으면 (iv)에 의해 $x \in K$이다. 둘째 문장은 $K \subseteq T$에서 $K^* \subseteq T^*$이므로 위의 귀납법의 결과이다.
:::

## 예시와 반례

:::example[원소 여섯 개인 집합 위의 규칙]
$X = \{1, 2, 3, 4, 5, 6\}$, $B = \{1\}$이고
$$
\begin{aligned}
R = \{&(\langle 1 \rangle, 2),\ (\langle 1, 2 \rangle, 5),\ (\varepsilon, 6), \\
&(\langle 3 \rangle, 4),\ (\langle 4, 5 \rangle, 3)\}
\end{aligned}
$$
이라 합시다. $B$를 포함하는 닫힌 부분집합은 $6$을 품고(전제가 없는 규칙), $1$이 있으므로 $2$를, $1$과 $2$가 있으므로 $5$를 품습니다. $\{1, 2, 5, 6\}$은 닫혀 있습니다. 전제가 모두 이 안에 드는 규칙은 처음 셋뿐이고 그 결론 $2$, $5$, $6$이 이 안에 들기 때문입니다. 따라서 (3)에 의해 $\operatorname{Clo}_R(\{1\}) = \{1, 2, 5, 6\}$입니다. $3$과 $4$는 서로를 전제로 해서만 얻어지므로 들지 않습니다. $B$를 포함하는 닫힌 부분집합은 $\{1, 2, 5, 6\}$과 $X$ 둘뿐입니다.

$\langle 1, 2, 5 \rangle$와 $\langle 6, 1, 2, 2, 5 \rangle$는 둘 다 $5$의 형성열입니다. 뒤의 것처럼 형성열에는 쓸데없는 항이나 되풀이되는 항이 있어도 됩니다. $\langle 1, 5 \rangle$는 형성열이 아닙니다. 둘째 자리의 $5$를 결론으로 하는 규칙은 $(\langle 1, 2 \rangle, 5)$뿐인데 그 전제 $2$가 앞에 나오지 않기 때문입니다.
:::

:::example[짝수 만들기]
$X = \mathbb{Z}$, $B = \{0\}$이라 하고, 한 자리 연산 $o_1(\langle x \rangle) = x + 2$ 하나로 된 족을 생각합시다. 닫힘 $K$는 $0$ 이상인 짝수 전체 $E_+ = \{2k : k \in \mathbb{Z},\ k \ge 0\}$입니다([[even-and-odd|짝수]]). $E_+$는 $0$을 품고 $2k + 2 = 2(k + 1)$이므로 닫혀 있어 (3)에 의해 $K \subseteq E_+$입니다. 거꾸로 $0 \in K$이고, $2k \in K$이면 (7)과 (2)에 의해 $2k + 2 = 2(k + 1) \in K$이므로 $k$에 대한 귀납법으로 모든 $k \ge 0$에서 $2k \in K$입니다.

연산 $o_2(\langle x \rangle) = x - 2$를 더하면 닫힘은 짝수 전체가 됩니다. 짝수 전체는 두 연산에 대해 닫혀 있고, $-2k \in K$이면 $-2k - 2 = -2(k + 1) \in K$이므로 $k$에 대한 같은 귀납법으로 모든 $k \ge 0$에서 $-2k$가 닫힘에 듭니다. (6)의 둘째 문장대로 규칙을 늘리면 닫힘이 커집니다.
:::

:::counterexample[규칙을 한 번만 적용한 집합이 닫히지 않는 경우]
위 첫째 예에서 $B$에 "전제가 모두 $B$에 드는 규칙의 결론"을 더하면 $\{1\} \cup \{2, 6\} = \{1, 2, 6\}$입니다. 이것은 닫혀 있지 않습니다. 전제 $1$, $2$가 모두 이 안에 드는 규칙 $(\langle 1, 2 \rangle, 5)$의 결론 $5$가 빠져 있기 때문입니다. (5)의 등식은 오른쪽의 전제가 $B$가 아니라 $K$ 자신에 들 것을 요구합니다.
:::

:::counterexample[전제가 없는 규칙이 있으면 빈 집합의 닫힘은 비어 있지 않다]
첫째 예의 $R$에서 $\operatorname{Clo}_R(\emptyset) = \{6\}$입니다. 닫힌 부분집합은 모두 $6$을 품어야 하고, 전제가 모두 $\{6\}$에 드는 규칙은 $(\varepsilon, 6)$뿐이므로 $\{6\}$은 닫혀 있습니다. 그래서 (6)의 마지막 문장의 가정 "전제가 없는 규칙이 없다"는 뺄 수 없습니다.
:::

## 확인 질문

:::check[$R$이 공집합이면 $\operatorname{Clo}_R(B)$는 무엇인가?]
$B$입니다. 규칙이 없으므로 모든 부분집합이 닫혀 있고, $B$를 포함하는 부분집합 가운데 가장 작은 것은 $B$ 자신입니다.
:::

:::check[$R$에 대해 닫힌 두 부분집합의 교집합은 닫혀 있는가?]
그렇습니다. $(s, y) \in R$이고 $s \in (S \cap T)^*$이면 $s \in S^*$이고 $s \in T^*$이므로 $y \in S$이고 $y \in T$입니다.
:::

:::check[$x$의 형성열은 하나뿐인가?]
아닙니다. 첫째 예에서 $\langle 1, 2, 5 \rangle$와 $\langle 6, 1, 2, 5 \rangle$가 둘 다 $5$의 형성열입니다. $x \in K$와 같은 것은 형성열이 있다는 것뿐입니다.
:::
