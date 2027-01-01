---
title: 무게중심 세분
title_en: Barycentric Subdivision
aliases: [깃발, 꼭대기 단체, 중심 세분, 첫째 무게중심 세분, barycentric subdivision, first barycentric subdivision, flag, chain of simplices]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 의 단체마다 그 번호를 꼭짓점으로 두고, 진부분집합으로 이어지는 단체의 열(깃발)마다 그 번호들의 집합을 단체로 둔 복합체를 K 의 무게중심 세분 Sd K 라 한다. Sd K 가 단체 복합체이고 꼭짓점이 K 의 단체와, 단체가 K 의 깃발과 하나씩 맞는다는 것, 차원이 K 와 같다는 것, p-단체 σ 를 꼭대기로 하는 Sd K 의 p-단체가 σ 의 꼭짓점 열과 하나씩 맞아 (p + 1)! 개라는 것, 차원이 0 이면 K 와 동형이라는 것을 보인다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, mathematical-induction, maximum-of-finite-set, increasing-listing-of-finite-set, factorial, number-of-injections, abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, ordered-simplex-symbol, code-of-a-finite-set-of-integers]
sources:
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Example 3.5, p.5"
    checked: original
    note: "출처는 X = (V, S)의 단체 σ = {v₀, …, vₙ}마다 무게중심 b_σ = (v₀ + ⋯ + vₙ)/(n + 1) ∈ ℝ^V 를 두고, 무게중심 전체를 꼭짓점 집합 V′으로, σ₀ ⊂ ⋯ ⊂ σₙ 인 무게중심의 집합 {b_{σ₀}, …, b_{σₙ}} 전체를 S′으로 하는 X′ = (V′, S′)을 'the barycentric subdivision' 이라 부른다. 이 항목은 꼭짓점 b_σ 자리에 정수 c(σ)를 둔 것이고, 열의 이웃한 두 단체가 서로 다르다는 조건을 정의에 적었다."
  - ref: mishra-subdivision
    loc: "3절 Barycentric subdivision of complex, Definition 3.2, p.10; Lemma 3.3, p.12"
    checked: original
    note: "Definition 3.2 는 0-뼈대에서 시작해 (p + 1)-단체마다 그 무게중심에서 이미 세분한 둘레 위로 뿔을 붙이는 귀납으로 세분을 정의하고 Bsd(K)로 쓴다. Lemma 3.3 은 그것이 이 항목의 꼴, 곧 단체의 열마다 무게중심들이 이루는 단체 전체와 같다고 증명 없이 진술한다. Lemma 3.3 은 단체를 큰 것부터 적으며, 인쇄된 식 'b_{σ₁} b_{σ₂} ⋯ b_{σ₂}, where σ₁ > σ₂ ⋯ > σₙ' 의 마지막 첨자는 뒤의 조건의 σₙ 과 맞지 않는다. 기호도 Definition 3.2 의 Bsd 와 달리 Sd 로 적혀 있다. 이 항목은 작은 것부터 적는다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.6 Topological Invariance 소절, Definition 4.1.25 뒤 두 문단과 Figure 4.1.7, pp.64–65"
    checked: original
    note: "출처도 뼈대의 차원에 대한 귀납으로 sd(K)를 만들고 'the first barycentric subdivision of K' 라 부르며, 원래의 꼭짓점을 sd(K)에 그대로 넣는다. 이 항목에서는 K 의 꼭짓점 v 자리에 정수 c({v})가 온다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
---

:::statement
단체 복합체, 단체, 꼭짓점 집합 $V(K)$, $p$-단체 전체 $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 꼭짓점 열과 크기순 꼭짓점 열은 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것이다. 정수의 유한집합 $\sigma$의 번호 $c(\sigma)$는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 것이고, 최댓값 $\max$는 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, $n!$은 [[factorial|계승]]의 것이다.

$K$가 단체 복합체라 하자.

**깃발.** $p \ge 0$이 정수이고, $K$의 단체의 열 $(\sigma_0, \dots, \sigma_p)$, 곧 함수 $\{0, \dots, p\} \to K$가 $0 \le i < p$인 모든 정수 $i$에서 $\sigma_i \subseteq \sigma_{i+1}$이고 $\sigma_i \ne \sigma_{i+1}$을 만족하면, 이 열을 $K$의 **깃발**(flag)이라 하고 $p + 1$을 그 **길이**라 한다. $\sigma_0, \dots, \sigma_p$를 깃발의 **항**이라 한다.

**무게중심 세분.** $K$의 깃발 $(\sigma_0, \dots, \sigma_p)$마다($p$는 $0$ 이상인 모든 정수를 움직인다) 정수의 집합 $\{c(\sigma_0), \dots, c(\sigma_p)\}$를 만들고, 이런 집합 전체의 집합을
$$
\operatorname{Sd} K
$$
로 쓴다. 이것을 $K$의 **무게중심 세분**(barycentric subdivision)이라 한다. 아래 (1)에 의해 이것은 단체 복합체이다.

**꼭대기 단체.** $s \in \operatorname{Sd} K$이면 $\max s$는 어떤 $\sigma \in K$의 번호이고, 번호가 $\max s$인 $\sigma$는 하나뿐이다. 이 $\sigma$를 $s$의 **꼭대기 단체**(top simplex)라 하고 $\operatorname{top}(s)$로 쓴다. 곧 $\operatorname{top}(s) \in K$이고 $c(\operatorname{top}(s)) = \max s$이다.

다음이 성립한다.

1. (단체 복합체) $\operatorname{Sd} K$는 단체 복합체이고
   $$
   V(\operatorname{Sd} K) = \{c(\sigma) : \sigma \in K\}
   $$
   이다. $\sigma$에 $c(\sigma)$를 대응시키는 함수 $K \to V(\operatorname{Sd} K)$는 [[injective-surjective-bijective|전단사]]이고, 따라서 $|V(\operatorname{Sd} K)| = |K|$이다.
2. (단체와 깃발)
   - (i) $S$가 $K$의 공집합이 아닌 부분집합일 때, $\{c(\sigma) : \sigma \in S\} \in \operatorname{Sd} K$인 것은 정확히 $S$의 모든 원소 $\sigma$, $\tau$에서 $\sigma \subseteq \tau$이거나 $\tau \subseteq \sigma$일 때이다. $\operatorname{Sd} K$의 모든 단체는 이런 $S$ 정확히 하나로 $\{c(\sigma) : \sigma \in S\}$의 꼴로 쓰인다.
   - (ii) $(\sigma_0, \dots, \sigma_p)$가 $K$의 깃발이면 $\{c(\sigma_0), \dots, c(\sigma_p)\}$는 $\operatorname{Sd} K$의 $p$-단체이고 그 크기순 꼭짓점 열은 $(c(\sigma_0), \dots, c(\sigma_p))$이다. $K$의 길이 $p + 1$인 깃발에 이 단체를 대응시키는 함수는 길이 $p + 1$인 깃발 전체의 집합에서 $(\operatorname{Sd} K)^{(p)}$로의 전단사이다.
3. (꼭대기 단체)
   - (i) $(\sigma_0, \dots, \sigma_p)$가 $K$의 깃발이고 $s = \{c(\sigma_0), \dots, c(\sigma_p)\}$이면 $\operatorname{top}(s) = \sigma_p$이고 $|\sigma_p| \ge p + 1$이다.
   - (ii) $s \in \operatorname{Sd} K$이고 $\sigma \in K$이며 $c(\sigma) \in s$이면 $\sigma \subseteq \operatorname{top}(s)$이다.
   - (iii) $s, s' \in \operatorname{Sd} K$이고 $s \subseteq s'$이면 $\operatorname{top}(s) \subseteq \operatorname{top}(s')$이다.
   - (iv) 모든 $\sigma \in K$에서 $\operatorname{top}(\{c(\sigma)\}) = \sigma$이고, $\operatorname{top}(s) = \sigma$이며 $|s| = |\sigma|$인 $s \in \operatorname{Sd} K$가 있다.
   - (v) (꼭짓점 열과 가장 긴 깃발) $p \ge 0$이 정수이고 $\sigma$가 $K$의 $p$-단체이며 $w = (w_0, \dots, w_p)$가 $\sigma$의 꼭짓점 열이면
     $$
     \begin{aligned}
     F_w = \{&c(\{w_0\}), \\
     &c(\{w_0, w_1\}), \dots, \\
     &c(\{w_0, \dots, w_p\})\}
     \end{aligned}
     $$
     은 $\operatorname{Sd} K$의 $p$-단체이고 $\operatorname{top}(F_w) = \sigma$이며, 그 크기순 꼭짓점 열은 여기 적은 차례 그대로이다. $w$에 $F_w$를 대응시키는 함수는 $\sigma$의 꼭짓점 열 전체의 집합에서 $\{s \in (\operatorname{Sd} K)^{(p)} : \operatorname{top}(s) = \sigma\}$로의 전단사이고, 이 집합의 원소는 $(p + 1)!$개이다. 또 $s \in (\operatorname{Sd} K)^{(p)}$이고 $\operatorname{top}(s) \subseteq \sigma$이면 $\operatorname{top}(s) = \sigma$이다.
4. (차원) $\operatorname{Sd} K = \emptyset$인 것은 정확히 $K = \emptyset$일 때이다. $K \ne \emptyset$이면 $\operatorname{Sd} K$의 차원은 $K$의 차원과 같다.
5. (차원이 $0$인 경우) $K$의 모든 단체가 원소를 하나만 가지면($K = \emptyset$이어도 된다) $\operatorname{Sd} K = \{\{c(\{v\})\} : v \in V(K)\}$이고, $v$에 $c(\{v\})$를 대응시키는 함수는 $K$에서 $\operatorname{Sd} K$로의 [[simplicial-map|단체 동형사상]]이다.
:::

:::english
Simplicial complexes, simplices, the vertex set $V(K)$, the set $K^{(p)}$ of all $p$-simplices and the dimension of a complex are as in the entry on simplicial complexes, and vertex sequences and increasing vertex sequences are as in the entry on vertex sequences and oriented symbols. The code $c(\sigma)$ of a finite set $\sigma$ of integers is as in the entry on codes of finite sets of integers, and the maximum $\max$ is as in the entry on maxima and minima of finite sets. The number of elements $|A|$ is as in the entry on its uniqueness, and $n!$ is as in the entry on factorials.

Let $K$ be a simplicial complex.

**Flags.** Let $p \ge 0$ be an integer. If a sequence $(\sigma_0, \dots, \sigma_p)$ of simplices of $K$, that is, a function $\{0, \dots, p\} \to K$, satisfies $\sigma_i \subseteq \sigma_{i+1}$ and $\sigma_i \ne \sigma_{i+1}$ for every integer $i$ with $0 \le i < p$, then it is called a **flag** of $K$, and $p + 1$ is called its **length**. The simplices $\sigma_0, \dots, \sigma_p$ are called the **terms** of the flag.

**Barycentric subdivision.** For each flag $(\sigma_0, \dots, \sigma_p)$ of $K$ (where $p$ ranges over all integers $\ge 0$) form the set of integers $\{c(\sigma_0), \dots, c(\sigma_p)\}$, and write
$$
\operatorname{Sd} K
$$
for the set of all these sets. It is called the **barycentric subdivision** of $K$. By (1) below it is a simplicial complex.

**Top simplex.** If $s \in \operatorname{Sd} K$, then $\max s$ is the code of some $\sigma \in K$, and there is only one $\sigma$ whose code is $\max s$. This $\sigma$ is called the **top simplex** of $s$ and is written $\operatorname{top}(s)$. That is, $\operatorname{top}(s) \in K$ and $c(\operatorname{top}(s)) = \max s$.

The following hold.

1. (Simplicial complex) $\operatorname{Sd} K$ is a simplicial complex and
   $$
   V(\operatorname{Sd} K) = \{c(\sigma) : \sigma \in K\}.
   $$
   The function $K \to V(\operatorname{Sd} K)$ assigning $c(\sigma)$ to $\sigma$ is a bijection, and hence $|V(\operatorname{Sd} K)| = |K|$.
2. (Simplices and flags)
   - (i) If $S$ is a nonempty subset of $K$, then $\{c(\sigma) : \sigma \in S\} \in \operatorname{Sd} K$ if and only if $\sigma \subseteq \tau$ or $\tau \subseteq \sigma$ for all elements $\sigma$, $\tau$ of $S$. Every simplex of $\operatorname{Sd} K$ is of the form $\{c(\sigma) : \sigma \in S\}$ for exactly one such $S$.
   - (ii) If $(\sigma_0, \dots, \sigma_p)$ is a flag of $K$, then $\{c(\sigma_0), \dots, c(\sigma_p)\}$ is a $p$-simplex of $\operatorname{Sd} K$ and its increasing vertex sequence is $(c(\sigma_0), \dots, c(\sigma_p))$. The function assigning this simplex to a flag of length $p + 1$ of $K$ is a bijection from the set of all flags of length $p + 1$ to $(\operatorname{Sd} K)^{(p)}$.
3. (Top simplex)
   - (i) If $(\sigma_0, \dots, \sigma_p)$ is a flag of $K$ and $s = \{c(\sigma_0), \dots, c(\sigma_p)\}$, then $\operatorname{top}(s) = \sigma_p$ and $|\sigma_p| \ge p + 1$.
   - (ii) If $s \in \operatorname{Sd} K$, $\sigma \in K$ and $c(\sigma) \in s$, then $\sigma \subseteq \operatorname{top}(s)$.
   - (iii) If $s, s' \in \operatorname{Sd} K$ and $s \subseteq s'$, then $\operatorname{top}(s) \subseteq \operatorname{top}(s')$.
   - (iv) For every $\sigma \in K$ we have $\operatorname{top}(\{c(\sigma)\}) = \sigma$, and there is $s \in \operatorname{Sd} K$ with $\operatorname{top}(s) = \sigma$ and $|s| = |\sigma|$.
   - (v) (Vertex sequences and longest flags) If $p \ge 0$ is an integer, $\sigma$ is a $p$-simplex of $K$ and $w = (w_0, \dots, w_p)$ is a vertex sequence of $\sigma$, then
     $$
     \begin{aligned}
     F_w = \{&c(\{w_0\}), \\
     &c(\{w_0, w_1\}), \dots, \\
     &c(\{w_0, \dots, w_p\})\}
     \end{aligned}
     $$
     is a $p$-simplex of $\operatorname{Sd} K$ with $\operatorname{top}(F_w) = \sigma$, and its increasing vertex sequence is in the order written here. The function assigning $F_w$ to $w$ is a bijection from the set of all vertex sequences of $\sigma$ to $\{s \in (\operatorname{Sd} K)^{(p)} : \operatorname{top}(s) = \sigma\}$, and this set has $(p + 1)!$ elements. Moreover, if $s \in (\operatorname{Sd} K)^{(p)}$ and $\operatorname{top}(s) \subseteq \sigma$, then $\operatorname{top}(s) = \sigma$.
4. (Dimension) $\operatorname{Sd} K = \emptyset$ if and only if $K = \emptyset$. If $K \ne \emptyset$, then the dimension of $\operatorname{Sd} K$ equals the dimension of $K$.
5. (Dimension $0$) If every simplex of $K$ has only one element ($K = \emptyset$ is allowed), then $\operatorname{Sd} K = \{\{c(\{v\})\} : v \in V(K)\}$, and the function assigning $c(\{v\})$ to $v$ is a simplicial isomorphism from $K$ to $\operatorname{Sd} K$.
:::

## 직관

삼각형의 가운데에 점을 하나 찍고, 세 변의 가운데에도 점을 찍은 뒤, 가운데 점에서 꼭짓점과 변의 가운데 점으로 선을 그으면 작은 삼각형 여섯 개가 생깁니다. 작은 삼각형 하나의 세 꼭짓점은 "큰 삼각형의 한 꼭짓점, 그 꼭짓점을 끝점으로 하는 변의 가운데, 삼각형의 가운데"입니다. 곧 꼭짓점 하나, 그것을 품는 변 하나, 그것을 품는 삼각형으로 이어지는 단체의 열입니다. 무게중심 세분은 이 그림을 모든 단체 복합체에서, 그림 없이 목록만으로 만든 것입니다. 새 꼭짓점은 $K$의 단체마다 하나씩이고, 새 단체는 깃발마다 하나씩입니다.

새 꼭짓점도 정수여야 하므로 단체 $\sigma$의 가운데 점 대신 번호 $c(\sigma)$를 씁니다. 진부분집합의 번호는 더 작으므로, 새 단체의 꼭짓점을 크기순으로 늘어놓으면 깃발의 순서가 그대로 나옵니다((2)의 (ii)). 가장 큰 꼭짓점에 해당하는 $K$의 단체가 꼭대기 단체 $\operatorname{top}(s)$이고, 새 단체 $s$는 큰 그림에서 단체 $\operatorname{top}(s)$ 안에 놓입니다. 이 말의 정확한 뜻은 실현을 다룰 때 정합니다.

$K$의 꼭짓점 $v$와 $\operatorname{Sd} K$의 꼭짓점 $c(\{v\})$는 같은 자리에 놓일 점이지만 정수로서는 다를 수 있습니다. 예를 들어 $c(\{1\}) = 4$입니다. $\operatorname{Sd} K$의 꼭짓점 $4$는 $K$의 꼭짓점 $4$가 아니라 $K$의 단체 $\{1\}$을 가리킵니다.

:::figure{name="barycentric-subdivision" alt="삼각형을 한 번 무게중심 세분한 그림. 꼭짓점 일곱 개에 번호 1, 4, 16, 5, 20, 17, 21이 적혀 있고, 번호가 4, 20, 21인 작은 삼각형이 색칠되어 있다."}
$K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체일 때, 새 꼭짓점을 단체의 무게중심에 놓고 번호를 적은 그림입니다. 꼭짓점 열 $w$를 바꾸면 깃발과 그것이 주는 단체 $F_w$가 바뀝니다. 세분한 횟수가 $2$, $3$이면 세분을 되풀이한 모양만 그리고 새 번호는 적지 않았으며, 색칠한 곳은 첫 세분의 $F_w$가 차지하던 자리입니다.
:::

## 증명

:::idea
포함으로 서로 견줄 수 있는 단체들의 유한집합을 번호의 크기순으로 늘어놓으면 깃발이 된다. 그래서 깃발 대신 "어느 두 원소도 포함으로 견줄 수 있는 부분집합 $S$"로 말할 수 있고, 이 조건은 부분집합으로 물려받으므로 단체 복합체의 조건이 바로 나온다.
:::

:::hint
$S$의 번호들을 크기순으로 늘어놓을 때 이웃한 두 번호의 집합이 어떻게 포함되는지는 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 (5)가 말해 줍니다.
:::

:::hint
$\operatorname{Sd} K$의 차원이 $K$의 차원 이상이라는 것은 단체 $\sigma$의 꼭짓점을 하나씩 더해 가는 깃발로 보입니다. (3)의 (v)의 전사는, 원소가 $p + 1$개인 집합 안의 길이 $p + 1$인 깃발에서 항마다 원소가 정확히 하나씩 늘 수밖에 없다는 데서 나옵니다.
:::

:::proof
"번호 (4)"처럼 쓴 것은 [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]]의 번호이다. $K$는 유한집합이고 $K$의 단체는 공집합이 아닌 $\mathbb{Z}$의 유한 부분집합이다([[abstract-simplicial-complex|단체 복합체]]의 (1)). $K$의 부분집합 $S$의 모든 원소 $\sigma$, $\tau$에서 $\sigma \subseteq \tau$이거나 $\tau \subseteq \sigma$이면 $S$가 **견줄 수 있는 집합**이라고 이 증명 안에서만 말하고, $S \subseteq K$에 대하여 $c(S) = \{c(\sigma) : \sigma \in S\}$로 쓴다.

**준비.** (가) $(\sigma_0, \dots, \sigma_p)$가 깃발이면 번호 (5)에 의해 $c(\sigma_0) < \dots < c(\sigma_p)$이다. 또 $i \le j$이면 포함을 이어 $\sigma_i \subseteq \sigma_j$이므로 $\{\sigma_0, \dots, \sigma_p\}$는 견줄 수 있는 집합이다.

(나) $S \subseteq K$가 공집합이 아니고 견줄 수 있는 집합이면 $S = \{\sigma_0, \dots, \sigma_p\}$인 깃발 $(\sigma_0, \dots, \sigma_p)$가 있다. 실제로 $S$는 유한집합의 부분집합이므로 유한집합이고, 번호 (4)와 [[image-of-finite-set]]의 2에 의해 $c(S)$는 원소를 $|S| = p + 1$개($p \ge 0$) 갖는 정수의 집합이다. $c(S)$의 [[increasing-listing-of-finite-set|크기순 나열]]을 $u$라 하고, $0 \le i \le p$에서 $\sigma_i$를 $c(\sigma_i) = u(i + 1)$인 $S$의 원소(번호 (4)에 의해 하나뿐이다)로 둔다. $S = \{\sigma_0, \dots, \sigma_p\}$이다. $0 \le i < p$이면 $c(\sigma_i) < c(\sigma_{i+1})$이고 $\sigma_i$와 $\sigma_{i+1}$은 포함으로 견줄 수 있으므로 번호 (5)에 의해 $\sigma_i \subseteq \sigma_{i+1}$이고 $\sigma_i \ne \sigma_{i+1}$이다.

(가)와 (나)에 의해 (다) $\operatorname{Sd} K$는 $K$의 공집합이 아닌 견줄 수 있는 부분집합 $S$에 대한 $c(S)$ 전체의 집합이다. 번호 (4)에 의해 $c(S) = c(S')$이면 $S = S'$이다($S$, $S'$은 $K$의 부분집합).

**(1)의 증명.** $V = c(K)$로 두면 $K$가 유한집합이므로 [[image-of-finite-set]]의 1에 의해 $V$는 $\mathbb{Z}$의 유한 부분집합이다. 단체 복합체의 세 조건을 본다. (i) (다)에 의해 $\operatorname{Sd} K$의 원소는 $V$의 공집합이 아닌 부분집합이다. (ii) $s = c(S)$이고 $t$가 $s$의 공집합이 아닌 부분집합이라 하자. $S' = \{\sigma \in S : c(\sigma) \in t\}$로 두면 $t = c(S')$이고 $S' \ne \emptyset$이며, $S'$은 견줄 수 있는 집합 $S$의 부분집합이므로 견줄 수 있는 집합이다. 따라서 $t \in \operatorname{Sd} K$이다. (iii) $\sigma \in K$이면 $\{\sigma\}$는 견줄 수 있는 집합이므로 $\{c(\sigma)\} \in \operatorname{Sd} K$이다. 따라서 $\operatorname{Sd} K$는 단체 복합체이고, [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $V(\operatorname{Sd} K) = V$이다. $\sigma$에 $c(\sigma)$를 대응시키는 함수 $K \to V$는 번호 (4)에 의해 단사이고 $V$의 정의에 의해 전사이다. [[number-of-elements-is-unique]]의 2에 의해 $|V| = |K|$이다.

**꼭대기 단체가 정해진다는 것.** $s \in \operatorname{Sd} K$이면 $s$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\max s \in s$가 있고, (1)에 의해 $c(\sigma) = \max s$인 $\sigma \in K$가 있으며 번호 (4)에 의해 하나뿐이다.

**(2)의 증명.** (i) 견줄 수 있는 집합이면 $c(S) \in \operatorname{Sd} K$라는 것은 (다)이다. 거꾸로 $c(S) \in \operatorname{Sd} K$이면 (다)에 의해 견줄 수 있는 $S' \subseteq K$가 있어 $c(S) = c(S')$이고, (다)의 끝에 의해 $S = S'$이다. 뒤의 문장도 (다)이다.

(ii) (가)에 의해 $c(\sigma_0) < \dots < c(\sigma_p)$이므로 이 집합은 원소를 $p + 1$개 갖고, [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (1)에 의해 $(c(\sigma_0), \dots, c(\sigma_p))$가 그 크기순 꼭짓점 열이다. 두 깃발이 같은 단체를 주면 크기순 꼭짓점 열이 같으므로 번호 (4)에 의해 모든 항이 같다. 따라서 이 함수는 단사이다. $s$가 $\operatorname{Sd} K$의 $p$-단체이면 정의에 의해 어떤 깃발 $(\sigma_0, \dots, \sigma_q)$가 주는 집합이고, 그 원소의 개수가 $q + 1$이므로 $q = p$이다. 따라서 전사이다.

**(3)의 증명.** (i) (가)에 의해 $\max s = c(\sigma_p)$이므로 $\operatorname{top}(s) = \sigma_p$이다. $|\sigma_i| \ge i + 1$을 $i$에 대한 [[mathematical-induction|귀납]]으로 보인다. $\sigma_0 \ne \emptyset$이므로 $|\sigma_0| \ge 1$이다. $i < p$이고 $|\sigma_i| \ge i + 1$이면 [[subset-of-finite-set]]의 2에 의해 $|\sigma_i| < |\sigma_{i+1}|$이므로 $|\sigma_{i+1}| \ge i + 2$이다.

(ii) $s$를 주는 깃발을 $(\sigma_0, \dots, \sigma_p)$라 하면 $c(\sigma) = c(\sigma_i)$인 $i$가 있고, 번호 (4)와 (가), (i)에 의해 $\sigma = \sigma_i \subseteq \sigma_p = \operatorname{top}(s)$이다.

(iii) $c(\operatorname{top}(s)) = \max s \in s \subseteq s'$이므로 $s'$에 (ii)를 쓰면 된다.

(iv) 첫째는 $\max\{c(\sigma)\} = c(\sigma)$에서 나온다. 둘째는 $\sigma$의 크기순 꼭짓점 열 $w$에 (v)의 첫 문장을 쓴 것이다($s = F_w$).

(v) $0 \le i \le p$에서 $\sigma_i = \{w_0, \dots, w_i\}$로 두면 $\sigma_i$는 $\sigma$의 공집합이 아닌 부분집합이므로 $K$의 단체이다. $w$가 단사이므로 $i < p$이면 $\sigma_i \subseteq \sigma_{i+1}$이고 $w_{i+1} \in \sigma_{i+1} - \sigma_i$이다. 따라서 $(\sigma_0, \dots, \sigma_p)$는 깃발이고, $F_w$는 이 깃발이 주는 단체이다. (2)의 (ii)에 의해 $F_w$는 $p$-단체이고 크기순 꼭짓점 열은 적은 것과 같으며, (i)에 의해 $\operatorname{top}(F_w) = \sigma_p = \sigma$이다.

$F_w = F_{w'}$이면 (2)의 (ii)에 의해 두 깃발이 같다. $w_0$과 $w'_0$은 깃발의 첫 항의 하나뿐인 원소이고, $1 \le i \le p$에서 $w_i$와 $w'_i$는 $i$번 항에서 $i - 1$번 항을 뺀 집합의 하나뿐인 원소이므로 $w = w'$이다. 따라서 단사이다.

$s \in (\operatorname{Sd} K)^{(p)}$이고 $\operatorname{top}(s) \subseteq \sigma$라 하자. $s$를 주는 깃발 $(\sigma_0, \dots, \sigma_p)$에서 (i)에 의해 $|\sigma_p| \ge p + 1 = |\sigma|$이고 $\sigma_p = \operatorname{top}(s) \subseteq \sigma$이므로 [[subset-of-finite-set]]의 1과 2에 의해 $\sigma_p = \sigma$이다. 이것이 (v)의 마지막 문장이다. 또 $0 \le i \le p$에서 $|\sigma_i| = i + 1$이다. 실제로 $(\sigma_0, \dots, \sigma_i)$도 깃발이므로 (i)에 의해 $|\sigma_i| \ge i + 1$이고, $|\sigma_p| = p + 1$에서 시작해 $i < p$이면 $|\sigma_i| < |\sigma_{i+1}|$이라는 것을 쓰면 $i$를 줄여 가는 귀납으로 $|\sigma_i| \le i + 1$이다. 따라서 $\sigma_0$과, $1 \le i \le p$에서 $\sigma_i - \sigma_{i-1}$은 원소가 하나씩이다. $w_0$을 $\sigma_0$의 원소, $w_i$를 $\sigma_i - \sigma_{i-1}$의 원소로 두면 $w_0, \dots, w_p$는 서로 다르고 $\{w_0, \dots, w_i\} = \sigma_i$이므로 $w = (w_0, \dots, w_p)$는 $\sigma$의 꼭짓점 열이고 $F_w = s$이다. 따라서 전사이다. $\sigma$의 꼭짓점 열은 원소가 $p + 1$개인 두 집합 $\{0, \dots, p\}$와 $\sigma$ 사이의 전단사이므로 [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (5)의 (i)에 의해 $(p + 1)!$개이다. $p = 0$이면 $\sigma = \{v\}$의 꼭짓점 열은 $(v)$ 하나이고 $F_{(v)} = \{c(\{v\})\}$이다.

**(4)의 증명.** [[abstract-simplicial-complex|단체 복합체]]의 (1)과 이 항목의 (1)에 의해 $\operatorname{Sd} K = \emptyset$인 것은 정확히 $\{c(\sigma) : \sigma \in K\} = \emptyset$, 곧 $K = \emptyset$일 때이다. $K \ne \emptyset$이고 $K$의 차원이 $d$라 하자. $s$가 $\operatorname{Sd} K$의 $p$-단체이면 (3)의 (i)에 의해 $p + 1 \le |\operatorname{top}(s)| \le d + 1$이므로 $\operatorname{Sd} K$의 차원은 $d$ 이하이다. $|\sigma| = d + 1$인 $\sigma \in K$에 (3)의 (iv)를 쓰면 $\operatorname{Sd} K$에 원소가 $d + 1$개인 단체가 있으므로 차원은 $d$이다.

**(5)의 증명.** 가정에 의해 $K = \{\{v\} : v \in V(K)\}$이다. $\{v\} \subseteq \{w\}$이면 $v = w$이므로 $K$의 공집합이 아닌 견줄 수 있는 부분집합은 원소가 하나뿐이고, (다)에 의해 $\operatorname{Sd} K = \{\{c(\{v\})\} : v \in V(K)\}$이다. $h(v) = c(\{v\})$로 정한 $h : V(K) \to \mathbb{Z}$는 번호 (4)에 의해 단사이고, [[simplicial-map|단체 사상]]의 (8)의 복합체 $h(K) = \{h(\sigma) : \sigma \in K\}$는 $\{\{c(\{v\})\} : v \in V(K)\} = \operatorname{Sd} K$이다. 그 (8)에 의해 $h$는 $K$에서 $\operatorname{Sd} K$로의 단체 동형사상이다.
:::

## 예시와 반례

:::example[변 하나의 세분]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이면 번호는 $c(\{0\}) = 1$, $c(\{1\}) = 4$, $c(\{0, 1\}) = 5$입니다. 길이 $1$인 깃발 셋과 길이 $2$인 깃발 $(\{0\}, \{0, 1\})$, $(\{1\}, \{0, 1\})$이 있으므로
$$
\begin{aligned}
\operatorname{Sd} K = \{&\{1\}, \{4\}, \{5\}, \\
&\{1, 5\}, \{4, 5\}\}
\end{aligned}
$$
입니다. 두 끝점 $1$, $4$가 가운데 점 $5$를 거쳐 이어진 모양이고, $\{1, 4\}$는 단체가 아닙니다. $\{0\}$과 $\{1\}$이 포함으로 견줄 수 없기 때문입니다. $\operatorname{top}(\{1, 5\}) = \{0, 1\}$이고 $\operatorname{top}(\{1\}) = \{0\}$입니다.
:::

:::example[꼭짓점이 음수인 떨어진 두 점]
$K = \{\{-1\}, \{1\}\}$이면 $c(\{-1\}) = 2$, $c(\{1\}) = 4$이므로 $\operatorname{Sd} K = \{\{2\}, \{4\}\}$입니다. (5)의 경우이고, $-1$을 $2$로, $1$을 $4$로 보내는 함수가 단체 동형사상입니다. 꼭짓점의 이름만 바뀝니다.
:::

:::example[꼭짓점의 크기순과 번호의 크기순]
$K$가 $\{-1, 0\}$ 위의 [[simplicial-complex-examples|꽉 찬 단체]]이면 $c(\{-1\}) = 2$, $c(\{0\}) = 1$, $c(\{-1, 0\}) = 3$입니다. $-1 < 0$이지만 번호는 $2 > 1$입니다. 번호의 크기가 포함의 순서를 따르는 것은 깃발 안에서이고, 한 깃발에 함께 들지 않는 $\{-1\}$과 $\{0\}$의 번호는 꼭짓점의 크기순을 따르지 않아도 됩니다.
:::

:::counterexample[이웃한 두 단체가 견줄 수 없는 열]
$K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체일 때 열 $(\{0\}, \{1, 2\})$는 원소의 개수가 커지지만 $\{0\}$이 $\{1, 2\}$의 부분집합이 아니어서 깃발이 아닙니다. 번호 $c(\{0\}) = 1$과 $c(\{1, 2\}) = 20$의 집합 $\{1, 20\}$은 (2)의 (i)에 의해 $\operatorname{Sd} K$의 단체가 아닙니다. 번호가 커진다는 것만으로는 단체가 되지 않습니다.
:::

:::counterexample[꼭짓점의 개수가 다른 두 복합체]
변 하나의 복합체 $K$는 꼭짓점이 $2$개이고 $\operatorname{Sd} K$는 꼭짓점이 $3$개이므로, 단체 동형사상이 꼭짓점 집합 사이의 전단사라는 데서 둘은 동형이 아닙니다. (5)에서 모든 단체가 원소를 하나만 갖는다는 가정을 빼면 $K$와 $\operatorname{Sd} K$가 동형이라는 결론이 여기서 깨집니다.
:::

## 확인 질문

:::check[깃발에서 단체로]
$K$가 $\{0, 1, 2\}$ 위의 꽉 찬 단체일 때, 깃발 $(\{1\}, \{1, 2\}, \{0, 1, 2\})$가 주는 $\operatorname{Sd} K$의 단체와 그 꼭대기 단체는 무엇입니까?

---

번호가 $c(\{1\}) = 4$, $c(\{1, 2\}) = 20$, $c(\{0, 1, 2\}) = 21$이므로 단체는 $\{4, 20, 21\}$입니다. 가장 큰 꼭짓점이 $21 = c(\{0, 1, 2\})$이므로 꼭대기 단체는 $\{0, 1, 2\}$입니다.
:::

:::check[단체에서 항을 빼면]
$s = \{c(\sigma_0), \dots, c(\sigma_p)\} \in \operatorname{Sd} K$이고 $p \ge 1$일 때, $s$에서 가장 큰 꼭짓점을 뺀 단체와 가장 작은 꼭짓점을 뺀 단체의 꼭대기 단체는 각각 무엇입니까?

---

가장 큰 꼭짓점 $c(\sigma_p)$를 빼면 깃발 $(\sigma_0, \dots, \sigma_{p-1})$이 주는 단체이므로 꼭대기 단체는 $\sigma_{p-1}$입니다. 이것은 $\sigma_p$의 부분집합이고 $\sigma_p$와 다릅니다. 가장 작은 꼭짓점 $c(\sigma_0)$를 빼면 깃발 $(\sigma_1, \dots, \sigma_p)$가 주는 단체이므로 꼭대기 단체는 그대로 $\sigma_p$입니다.
:::

:::check[두 단체의 꼭대기 단체가 같을 때]
$s, s' \in \operatorname{Sd} K$이고 $\operatorname{top}(s) = \operatorname{top}(s')$이면 $s = s'$입니까?

---

아닙니다. 변 하나의 세분에서 $\{1, 5\}$와 $\{4, 5\}$는 서로 다르지만 꼭대기 단체가 둘 다 $\{0, 1\}$입니다. $\{5\}$의 꼭대기 단체도 $\{0, 1\}$입니다.
:::
