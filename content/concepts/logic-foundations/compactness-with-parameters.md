---
title: 매개 상수와 원소가 있는 콤팩트성
title_en: Compactness with parameters and elements
aliases: [기호 옮기기, 할당판 콤팩트성 정리, 타입의 콤팩트성, compactness for sets of formulas, compactness for types]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 언어의 문장에 대한 콤팩트성 정리를 매개 상수가 나오는 문장, 자유변수가 있는 논리식의 집합, 귀결의 꼴로 넓힌다. 기호의 이름을 짝수 번호로 옮겨 매개 상수의 자리를 비우고 새 상수 기호로 바꾸는 방법을 쓴다.
requires: [formula-with-parameters, theory-and-elementary-equivalence, first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, compactness-theorem, countably-infinite-set, string-of-symbols, function-composition, finite-set, image-of-finite-set, subset-of-finite-set, finite-preimages-lemma, nonstandard-model-of-arithmetic, sentences-about-size]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Compactness theorem(s) 장, Compactness for types 절, Fact fact_compattezzatipi 와 증명, compactness.tex:85–113, Compactness Theorem for types, compactness.tex:135–153; Compactness via ultraproducts 절, Corollary compattezza2, compactness.tex:55–61"
    checked: original
    note: "출처의 Fact(99–101행)는 'Every finitely consistent type p(x) ⊆ L is consistent' 이고, 여기서 type 은 논리식의 집합, consistent 는 어떤 구조의 원소의 열이 모두 만족시킨다는 것이다. 증명(103–109행)은 언어에 x 와 길이가 같은 새 상수 기호의 열 c 를 더해 p(c)에 콤팩트성 정리를 쓰고 축소한다. 이 항목의 (3)과 (4)는 이론 T 를 함께 둔 꼴이고, 모형의 정의역을 가산으로 잡을 수 있다는 것을 더했다. 더할 상수로 매개 상수를 쓰고, 언어가 상수 기호를 모두 쓰고 있는 경우까지 다루려고 기호를 옮기는 (1)을 먼저 두었다. Corollary compattezza2(55–57행)는 귀결의 유한한 꼴이고 (2)의 둘째 문장, (5)와 이어진다. 111–113행은 유한 부분집합마다 같은 모형 M 안에서 만족시킬 수 있다는 것을 'finitely consistent in M' 이라 부르고, 135–153행의 정리는 그런 집합이 M 을 초등적으로 품는 구조에서 만족된다고 적는다. 반례 '유한 부분집합은 모두 만족시킬 수 있지만 그 모형 안에서는 전체를 만족시킬 수 없는 집합'이 그 구별을 다룬다."
  - ref: mathlib4-model-theory
    loc: "isSatisfiable_of_isSatisfiable_onTheory, isSatisfiable_onTheory_iff, Satisfiability.lean:83–92; LHom.realize_onSentence, LHom.onTheory_model, Semantics.lean:696–698, 745–748"
    checked: original
    note: "출처의 isSatisfiable_onTheory_iff 는 언어 사이의 단사인 옮기기 φ : L →ᴸ L' 에서 이론 T 가 만족가능한 것과 옮긴 이론이 만족가능한 것이 같다는 것이다. 이 항목의 (1)의 (iii)과 같은 내용이다. 증명은 한 방향에서 φ 를 따라 구조를 당기고, 다른 방향에서 φ 의 상 밖의 기호에 기본값을 준다. realize_onSentence 와 onTheory_model 은 옮긴 문장과 이론의 참이 당긴 구조에서의 참과 같다는 것이고 (1)의 (ii)에 대응한다."
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, Definition, Theorem thm:compactness, 산술의 표준 모형에 관한 연습문제, content/first-order-logic/completeness/compactness.tex:29–42, 123–153, 156–167; Non-standard Models of Arithmetic 절, Theorem thm:non-std 의 증명, content/model-theory/basics/nonstandard-arithmetic.tex:39–64"
    checked: original
    note: "출처의 정의(29–31행)는 논리식의 집합 Γ 의 유한 부분집합이 모두 만족가능할 때 finitely satisfiable 이라 하고, 정리(33–42행)는 문장의 집합에 대해 귀결의 꼴과 만족가능의 꼴을 함께 적는다. 이 항목의 (2)는 그 정리를 매개 상수가 나오는 어휘에서 적은 것이다. 출처의 연습문제는 산술의 표준 모형에서 모든 n 에 대한 'n 의 숫자항 < x' 를 만족시키는 원소가 없지만, 참인 문장이 같으면서 그런 원소를 갖는 구조가 있음을 콤팩트성 정리로 보이라고 한다. 예시 '얼마든지 큰 원소를 찾는 조건'과 반례 '유한 부분집합은 모두 만족시킬 수 있지만 그 모형 안에서는 전체를 만족시킬 수 없는 집합'이 같은 대상을 다룬다. 123–153행의 예는 유리수의 이론에 모든 k 에 대한 '0 < c, c × k < 1' 을 더해 무한소를 얻는 것으로 같은 발상이다. nonstandard-arithmetic.tex:39–64 는 참인 산술에 모든 n 에 대한 'n 의 숫자항 < c' 를 더해 가산 모형을 얻는다. 예시 '얼마든지 큰 원소를 찾는 조건'과 같은 대상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘, 언어, 항 기호, 관계 기호, 자리수, 함수 기호 $f^k_n$과 관계 기호 $R^k_n$, 매개 상수 $\mathfrak{a}_n$, $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식, $\Sigma^*$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 구조, 정의역, 해석은 [[structure-for-a-language|L-구조]]의 것이며, 할당과 $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이다. 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, 만족가능과 논리적 귀결은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 닫기 $\forall x_1 \cdots \forall x_n A$, 유한 연언 $\bigwedge$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, $L$-이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 유한집합은 [[finite-set|유한집합]]의 것이다. 아래에서 $L$은 언어, $M$, $M'$은 어휘이다.

**기호 옮기기.** 함수 $\rho : M \to M'$이 모든 $k$에서 $M$의 $k$자리 항 기호를 $M'$의 $k$자리 항 기호로, $M$의 $k$자리 관계 기호를 $M'$의 $k$자리 관계 기호로 보낸다고 하자. $M$의 원소 $\sigma$에서 값이 $\rho(\sigma)$이고 나머지 기호는 그대로 두는 함수 $\Sigma \to \Sigma$를 $\hat{\rho}$로 쓰고, 기호열 $u \in \Sigma^*$에서 $u^\rho = \hat{\rho} \circ u$로 둔다. 곧 $u^\rho$는 $u$의 기호를 하나씩 $\hat{\rho}$로 바꾼 것이다. $\Gamma \subseteq \mathrm{Sent}_M$이면 $\Gamma^\rho = \{A^\rho : A \in \Gamma\}$로 쓴다. $\mathfrak{M}' = (D, I')$이 $M'$-구조이면 $\mathfrak{M}'_\rho = (D, I' \circ \rho)$를 $\rho$로 **당긴 구조**라 한다.

다음이 성립한다.

1. (기호 옮기기) $\rho$가 위와 같다고 하자.
   - (i) $t$가 $M$-항이면 $t^\rho$는 $M'$-항이고, $A$가 $M$-논리식이면 $A^\rho$는 $M'$-논리식이며 $\operatorname{FV}(A^\rho) = \operatorname{FV}(A)$이다.
   - (ii) $\mathfrak{M}'$이 정의역이 $D$인 $M'$-구조이면 $\mathfrak{M}'_\rho$는 정의역이 $D$인 $M$-구조이고, 모든 $M$-논리식 $A$와 $D$ 위의 모든 할당 $s$에서 $\mathfrak{M}'_\rho \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A^\rho[s]$일 때이다.
   - (iii) $\rho$가 단사이면 모든 $M$-구조는 정의역이 같은 어떤 $M'$-구조 $\mathfrak{M}'$의 $\mathfrak{M}'_\rho$이다. 그래서 $\Gamma \subseteq \mathrm{Sent}_M$과 집합 $D$에 대하여, 정의역이 $D$인 $\Gamma$의 모형이 있는 것은 정확히 정의역이 $D$인 $\Gamma^\rho$의 모형이 있을 때이다.
2. (아무 어휘에서) $\Gamma \subseteq \mathrm{Sent}_M$이고 $\Gamma$의 유한 부분집합이 모두 만족가능하면, $\Gamma$는 정의역이 가산인 $M$-구조를 모형으로 갖는다. 또 $A$가 $M$-문장이고 $\Gamma \models A$이면 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에서 $\Gamma_0 \models A$이다. 특히 $M = L(\mathfrak{a})$일 때, 곧 매개 상수가 나오는 문장에서도 성립한다.
3. (할당판) $T$가 $L$-이론이고 $\Phi$가 $L$-논리식의 집합이라 하자. 모든 유한 부분집합 $T_0 \subseteq T$와 $\Phi_0 \subseteq \Phi$에 대하여, $T_0$의 모형과 그 정의역 위의 할당으로서 그 할당이 $\Phi_0$의 모든 원소를 만족시키는 것이 있다고 하자. 그러면 정의역이 가산인 $T$의 모형 $\mathfrak{M}$과 그 정의역 위의 할당 $s$로서, 모든 $A \in \Phi$에서 $\mathfrak{M} \models A[s]$인 것이 있다.
4. (원소의 열) $T$가 $L$-이론이고 $n \ge 0$이 정수이며 $\Phi$가 $n$-논리식인 $L$-논리식의 집합이라 하자. 모든 유한 부분집합 $T_0 \subseteq T$와 $\Phi_0 \subseteq \Phi$에 대하여, $T_0$의 모형과 그 정의역의 원소의 길이 $n$인 열로서 그 열이 $\Phi_0$의 모든 원소를 만족시키는 것이 있다고 하자. 그러면 정의역이 가산인 $T$의 모형 $\mathfrak{M}$과 그 정의역의 원소의 길이 $n$인 열 $\vec{a}$로서, 모든 $A \in \Phi$에서 $\mathfrak{M} \models A[\vec{a}]$인 것이 있다.
5. (귀결의 꼴) $T$, $n$, $\Phi$가 (4)와 같고(유한 부분집합에 관한 가정은 하지 않는다) $B$가 $n$-논리식인 $L$-논리식이면 다음 둘은 동치이다.
   - (가) $T$의 모든 모형 $\mathfrak{M}$과, $\Phi$의 모든 원소를 만족시키는 그 정의역의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models B[\vec{a}]$이다.
   - (나) 정수 $k \ge 0$과 $A_1, \dots, A_k \in \Phi$로서
     $$
     \begin{gathered}
     T \models \forall x_1 \cdots \forall x_n \\
     \textstyle \bigl(\bigwedge_{i=1}^{k} A_i \to B\bigr)
     \end{gathered}
     $$
     인 것이 있다.

(3)과 (4)의 가정은 유한 부분집합마다 다른 모형과 다른 할당(열)이 있어도 된다. $T$의 한 모형에서 $\Phi$의 유한 부분집합마다 그것을 만족시키는 할당(열)이 있으면 가정은 성립한다.
:::

:::english
Let $L$ be a language and $M$, $M'$ vocabularies.

**Transporting symbols.** Let $\rho : M \to M'$ send, for each $k$, $k$-ary term symbols of $M$ to $k$-ary term symbols of $M'$ and $k$-ary relation symbols to $k$-ary relation symbols. Let $\hat{\rho} : \Sigma \to \Sigma$ be $\rho$ on $M$ and the identity elsewhere, and for a string $u$ put $u^\rho = \hat{\rho} \circ u$. For $\Gamma \subseteq \mathrm{Sent}_M$ put $\Gamma^\rho = \{A^\rho : A \in \Gamma\}$. For an $M'$-structure $\mathfrak{M}' = (D, I')$, the structure $\mathfrak{M}'_\rho = (D, I' \circ \rho)$ is called the structure **pulled back** along $\rho$.

The following hold.

1. (Transporting symbols) Let $\rho$ be as above.
   - (i) If $t$ is an $M$-term, $t^\rho$ is an $M'$-term; if $A$ is an $M$-formula, $A^\rho$ is an $M'$-formula and $\operatorname{FV}(A^\rho) = \operatorname{FV}(A)$.
   - (ii) If $\mathfrak{M}'$ is an $M'$-structure with domain $D$, then $\mathfrak{M}'_\rho$ is an $M$-structure with domain $D$, and for every $M$-formula $A$ and every assignment $s$ on $D$, $\mathfrak{M}'_\rho \models A[s]$ if and only if $\mathfrak{M}' \models A^\rho[s]$.
   - (iii) If $\rho$ is injective, every $M$-structure is $\mathfrak{M}'_\rho$ for some $M'$-structure $\mathfrak{M}'$ with the same domain. Hence, for $\Gamma \subseteq \mathrm{Sent}_M$ and a set $D$, $\Gamma$ has a model with domain $D$ if and only if $\Gamma^\rho$ has one.
2. (Arbitrary vocabularies) If $\Gamma \subseteq \mathrm{Sent}_M$ and every finite subset of $\Gamma$ is satisfiable, then $\Gamma$ has an $M$-structure with countable domain as a model. If moreover $A$ is an $M$-sentence and $\Gamma \models A$, then $\Gamma_0 \models A$ for some finite $\Gamma_0 \subseteq \Gamma$. In particular this holds for $M = L(\mathfrak{a})$, that is, for sentences containing parameters.
3. (Assignments) Let $T$ be an $L$-theory and $\Phi$ a set of $L$-formulas. Suppose that for all finite $T_0 \subseteq T$ and $\Phi_0 \subseteq \Phi$ there are a model of $T_0$ and an assignment on its domain satisfying every element of $\Phi_0$. Then there are a model $\mathfrak{M}$ of $T$ with countable domain and an assignment $s$ on its domain with $\mathfrak{M} \models A[s]$ for all $A \in \Phi$.
4. (Sequences of elements) Let $T$ be an $L$-theory, $n \ge 0$ an integer and $\Phi$ a set of $L$-formulas that are $n$-formulas. Suppose that for all finite $T_0 \subseteq T$ and $\Phi_0 \subseteq \Phi$ there are a model of $T_0$ and a sequence of length $n$ in its domain satisfying every element of $\Phi_0$. Then there are a model $\mathfrak{M}$ of $T$ with countable domain and a sequence $\vec{a}$ of length $n$ in its domain with $\mathfrak{M} \models A[\vec{a}]$ for all $A \in \Phi$.
5. (Consequences) Let $T$, $n$, $\Phi$ be as in (4), without the assumption on finite subsets, and let $B$ be an $L$-formula that is an $n$-formula. The following are equivalent.
   - (a) For every model $\mathfrak{M}$ of $T$ and every sequence $\vec{a}$ of length $n$ in its domain satisfying all elements of $\Phi$, $\mathfrak{M} \models B[\vec{a}]$.
   - (b) There are an integer $k \ge 0$ and $A_1, \dots, A_k \in \Phi$ with $T \models \forall x_1 \cdots \forall x_n (\bigwedge_{i=1}^{k} A_i \to B)$.

In (3) and (4) the model and the assignment (sequence) may depend on the finite subsets. The assumption holds if in one model of $T$ every finite subset of $\Phi$ is satisfied by some assignment (sequence).
:::

## 직관

콤팩트성 정리는 문장의 집합에 대한 정리입니다. 그런데 "이 조건들을 모두 만족하는 원소가 있는가"를 물을 때는 자유변수가 있는 논리식의 집합을 다루게 됩니다. 방법은 간단합니다. 찾는 원소에 새 상수로 이름을 붙이면 조건들이 그 이름에 관한 문장이 됩니다. 문장의 집합에 모형이 있으면 그 이름이 가리키는 원소가 찾던 원소입니다.

새 이름으로는 매개 상수 $\mathfrak{a}_1, \mathfrak{a}_2, \dots$를 씁니다. 언어에는 매개 상수가 들어 있지 않으므로 늘 새 이름입니다. 다만 앞의 콤팩트성 정리는 언어의 문장, 곧 매개 상수가 없는 문장에 대해서만 말합니다. 그래서 매개 상수를 상수 기호로 바꿀 자리가 있어야 하는데, 언어 $L$이 상수 기호를 이미 모두 쓰고 있을 수도 있습니다. 기호의 번호 $m$을 $2m$으로 옮기면 홀수 번호가 모두 비므로, 매개 상수를 홀수 번호의 상수 기호로 바꾸면 됩니다. (1)은 이렇게 이름을 바꾸어도 만족이 달라지지 않는다는 것입니다.

(5)는 귀결에 관한 말입니다. 조건을 무한히 많이 걸어야 $B$가 나온다면, 사실은 그 가운데 유한 개만으로 나옵니다.

## 증명

:::idea
(1)은 항과 논리식에 대한 귀납이다. (2)는 매개 상수의 자리를 비우는 단사 $\rho$로 언어의 문장으로 옮겨 콤팩트성 정리를 쓴다. (3)은 할당이 $x_n$에 주는 값의 이름을 $\mathfrak{a}_n$으로 하여 논리식을 문장으로 바꾼 뒤 (2)를 쓴다. (4)는 (3)의 특수한 경우이고 (5)는 (4)의 대우이다.
:::

:::hint
$\{f^0_n : n \in \mathbb{N}\} \subseteq L$인 언어에서, $L$의 기호와 매개 상수를 모두 하나의 언어의 서로 다른 기호로 보내는 단사를 만들어 보라.
:::

:::hint
$A$의 자유변수가 $x_1, \dots, x_N$ 가운데 있을 때 $A(\mathfrak{a}_1/x_1) \cdots (\mathfrak{a}_N/x_N)$이 참인 것은 어떤 할당이 $A$를 만족시키는 것인가?
:::

:::proof
**(1)** 이어 붙이기의 정의([[string-of-symbols|기호열]])에서 $(u \frown v)^\rho = u^\rho \frown v^\rho$이다. $M$의 원소가 아닌 기호, 특히 변수와 논리 기호는 $\hat{\rho}$로 바뀌지 않는다.

(i) $\langle x \rangle^\rho = \langle x \rangle$이고 $(f t_1 \dots t_k)^\rho = \rho(f) t_1^\rho \dots t_k^\rho$이며 $\rho(f)$는 $M'$의 $k$자리 항 기호이므로, 항에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))에 의해 $t^\rho$는 $M'$-항이다. 또
$$
\begin{gathered}
\bot^\rho = \bot, \\
(R t_1 \dots t_k)^\rho = \rho(R) t_1^\rho \dots t_k^\rho, \\
(t_1 \doteq t_2)^\rho = (t_1^\rho \doteq t_2^\rho), \\
(\neg A)^\rho = \neg A^\rho, \\
(A \ast B)^\rho = (A^\rho \ast B^\rho), \\
(Q x A)^\rho = Q x A^\rho
\end{gathered}
$$
($\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$)이므로 논리식에 대한 귀납에 의해 $A^\rho$는 $M'$-논리식이다. $\hat{\rho}$는 변수를 그대로 두고 변수가 아닌 기호를 변수가 아닌 기호로 보내므로, 항이나 원자 논리식 $u$에 나오는 변수와 $u^\rho$에 나오는 변수는 같다. 그래서 $\operatorname{FV}$의 정의의 등식을 따라 귀납하면 $\operatorname{FV}(A^\rho) = \operatorname{FV}(A)$이다.

(ii) $\sigma$가 $M$의 $k$자리 항 기호이면 $\rho(\sigma)$는 $M'$의 $k$자리 항 기호이므로 $I'(\rho(\sigma))$는 $D^{\{1, \dots, k\}}$에서 $D$로의 함수이고, 관계 기호에서도 같다. 그래서 $\mathfrak{M}'_\rho$는 $M$-구조이고, $\mathfrak{M}'_\rho$에서 $\sigma$의 해석은 $\mathfrak{M}'$에서 $\rho(\sigma)$의 해석이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)과 항에 대한 귀납에 의해 모든 $M$-항 $t$와 할당 $s$에서 $\mathfrak{M}'_\rho$에서의 $t$의 값은 $(t^\rho)^{\mathfrak{M}'}[s]$이다. 같은 항목의 (2)와 (i)의 등식들을 써서 논리식에 대해 귀납하면(모든 할당에서 한꺼번에) 주장이 나온다. 양화사에서는 $\mathfrak{M}'_\rho \models (\exists x A)[s]$인 것이 정확히 어떤 $d \in D$에서 $\mathfrak{M}'_\rho \models A[s[d/x]]$일 때, 귀납 가정에 의해 정확히 어떤 $d \in D$에서 $\mathfrak{M}' \models A^\rho[s[d/x]]$일 때, 곧 $\mathfrak{M}' \models (\exists x A^\rho)[s]$일 때이고, $\forall$에서는 "어떤 $d$"가 "모든 $d$"가 된다.

(iii) $\mathfrak{M} = (D, I)$가 $M$-구조라 하자. $\rho$가 단사이므로 $\rho(M)$의 원소 $\rho(\sigma)$에서 값이 $I(\sigma)$인 함수 $J$가 있고, $(D, J)$는 $\rho(M)$-구조이다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 그 $M'$으로의 확장 $\mathfrak{M}' = (D, I')$이 있고($D \ne \emptyset$이므로 $a \in D$를 하나 잡는다), $I'(\rho(\sigma)) = I(\sigma)$이므로 $\mathfrak{M}'_\rho = \mathfrak{M}$이다. 둘째 문장은 이것과 (ii)에서 나온다.

**(2)** $M$의 원소에서 정의된 함수 $\rho$를
$$
\begin{gathered}
\rho(f^k_m) = f^k_{2m}, \quad \rho(R^k_m) = R^k_{2m}, \\
\rho(\mathfrak{a}_m) = f^0_{2m-1}
\end{gathered}
$$
로 정한다. [[first-order-language|1차 언어]]의 (2)에 의해 이것은 뜻이 있고, 자리수를 지키며, 짝수와 홀수가 겹치지 않으므로 단사이다. $L_1 = \rho(M)$은 함수 기호와 관계 기호만으로 이루어진 집합이므로 언어이다. $\rho$를 $M$에서 $L_1$로의 함수로 보면 (1)을 쓸 수 있고, $\Gamma^\rho \subseteq \mathrm{Sent}_{L_1}$이다.

$\Delta$가 $\Gamma^\rho$의 유한 부분집합이라 하자. $\hat{\rho}$는 $M$의 원소, 변수, 논리 기호로 이루어진 집합 위에서 단사이다($\rho(M)$의 원소는 변수도 논리 기호도 아니다). $M$-논리식에는 이 집합의 기호만 나오므로(항과 1차 논리식의 (3)), $A$에 $A^\rho$를 대응시키는 함수는 $M$-논리식의 집합 위에서 단사이다. $\Gamma_0 = \{A \in \Gamma : A^\rho \in \Delta\}$로 두면 이 함수는 $\Gamma_0$에서 $\Delta$로의 전단사를 주므로 $\Gamma_0$은 유한집합이고 $\Delta = \Gamma_0^\rho$이다. 가정에 의해 $\Gamma_0$은 모형을 가지므로 (1)의 (iii)에 의해 $\Delta$도 모형을 갖는다. 따라서 $\Gamma^\rho$는 유한 만족가능하고, [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)에 의해 정의역이 가산인 $L_1$-구조를 모형으로 갖는다. (1)의 (iii)에 의해 $\Gamma$는 정의역이 가산인 $M$-구조를 모형으로 갖는다.

$\Gamma \models A$라 하자. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (5)의 (i)에 의해 $\Gamma \cup \{\neg A\}$는 만족 불가능하므로, 앞에서 보인 것에 의해 만족 불가능한 유한 부분집합 $\Delta \subseteq \Gamma \cup \{\neg A\}$가 있다. $\Gamma_0 = \Delta - \{\neg A\}$는 $\Gamma$의 유한 부분집합이고, $\Delta \subseteq \Gamma_0 \cup \{\neg A\}$이므로 $\Gamma_0 \cup \{\neg A\}$는 만족 불가능하다. 다시 (5)의 (i)에 의해 $\Gamma_0 \models A$이다.

**(3)** $L$-논리식 $A$에 대하여 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_N\}$인 정수 $N \ge 0$ 가운데 가장 작은 것을 잡아([[formula-with-parameters|원소를 넣은 논리식]]의 (1)에 의해 그런 $N$이 있다)
$$
A^\circ = A(\mathfrak{a}_1/x_1) \cdots (\mathfrak{a}_N/x_N)
$$
으로 둔다. 원소를 넣은 논리식의 (5)의 (i)에 의해 $A^\circ$는 $L(\mathfrak{a})$-문장이다. $L$-구조 $\mathfrak{M} = (D, I)$와 $D$ 위의 할당 $s$에 대하여, 모든 $n$에서 $\mathfrak{a}_n$의 해석이 $s(x_n)$이 되게 $\mathfrak{M}$을 확장한 $L(\mathfrak{a})$-구조를 $\mathfrak{M}_s$로 쓴다. 같은 (5)의 (i), (9)의 (i), (1)을 차례로 쓰면 다음 넷은 서로 같은 조건이다.
$$
\begin{gathered}
\mathfrak{M}_s \models A^\circ, \\
\mathfrak{M}_s \models A[s(x_1), \dots, s(x_N)], \\
\mathfrak{M} \models A[s(x_1), \dots, s(x_N)], \\
\mathfrak{M} \models A[s]
\end{gathered} \qquad (\ast)
$$
거꾸로 $\mathfrak{M}'$이 $L(\mathfrak{a})$-구조이면 $\mathfrak{M} = \mathfrak{M}'|_L$과 $s(x_n) = \mathfrak{a}_n^{\mathfrak{M}'}$인 할당 $s$에 대하여 $\mathfrak{M}' = \mathfrak{M}_s$이다.

$\Gamma = T \cup \{A^\circ : A \in \Phi\} \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$로 두고 $\Delta$를 $\Gamma$의 유한 부분집합이라 하자. $T_0 = \Delta \cap T$는 $T$의 유한 부분집합이다. $\Delta - T_0$의 원소는 모두 $A$에 $A^\circ$를 대응시키는 함수 $\Phi \to \mathrm{Sent}_{L(\mathfrak{a})}$의 상에 든다. $\Delta - T_0$의 원소를 늘어놓고 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (i)을 쓰면, $\Phi$의 유한 부분집합 $\Phi_0$으로서 $\Delta \subseteq T_0 \cup \{A^\circ : A \in \Phi_0\}$인 것이 있다. 가정에 의해 $T_0$의 모형 $\mathfrak{M}$과 $\Phi_0$의 모든 원소를 만족시키는 할당 $s$가 있다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (2)의 (iii)에 의해 $\mathfrak{M}_s \models T_0$이고, $(\ast)$에 의해 $A \in \Phi_0$에서 $\mathfrak{M}_s \models A^\circ$이므로 $\mathfrak{M}_s \models \Delta$이다. 따라서 $\Gamma$의 유한 부분집합은 모두 만족가능하고, (2)에 의해 $\Gamma$는 정의역이 가산인 $L(\mathfrak{a})$-구조 $\mathfrak{M}'$을 모형으로 갖는다. $\mathfrak{M}' = \mathfrak{M}_s$인 $\mathfrak{M} = \mathfrak{M}'|_L$과 $s$를 잡으면, 구조의 축소와 확장의 (2)의 (iii)에 의해 $\mathfrak{M} \models T$이고, $(\ast)$에 의해 모든 $A \in \Phi$에서 $\mathfrak{M} \models A[s]$이다.

**(4)** 원소를 넣은 논리식의 (1)에 의해, $n$-논리식 $A$와 할당 $s$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M} \models A[s(x_1), \dots, s(x_n)]$일 때이고, 길이 $n$인 열마다 그것을 $x_1, \dots, x_n$에서의 값으로 갖는 할당이 있다. 그래서 가정은 (3)의 가정과 같고, (3)이 주는 $\mathfrak{M}$, $s$에서 $\vec{a} = \langle s(x_1), \dots, s(x_n) \rangle$으로 두면 된다.

**(5)** (나)이면, $\mathfrak{M} \models T$이고 $\vec{a}$가 $\Phi$의 모든 원소를 만족시킬 때 원소를 넣은 논리식의 (4)의 (ii)에 의해 $\mathfrak{M} \models (\bigwedge_{i=1}^{k} A_i \to B)[\vec{a}]$이고, 같은 항목의 (8)에 의해 $\mathfrak{M} \models (\bigwedge_{i=1}^{k} A_i)[\vec{a}]$이므로 (2)의 (i)에 의해 $\mathfrak{M} \models B[\vec{a}]$이다. 곧 (가)이다.

(가)라 하자. $T$의 모형과 그 정의역의 원소의 길이 $n$인 열로서 $\Phi \cup \{\neg B\}$의 모든 원소를 만족시키는 것은 없다. (4)를 $\Phi \cup \{\neg B\}$에 쓰면, 유한 부분집합 $T_0 \subseteq T$와 $\Psi_0 \subseteq \Phi \cup \{\neg B\}$로서 $T_0$의 어느 모형의 어느 열도 $\Psi_0$의 모든 원소를 만족시키지 않는 것이 있다. $\Psi_0 - \{\neg B\}$의 원소를 $A_1, \dots, A_k$로 늘어놓자($k \ge 0$). 이들은 $\Phi$의 원소이다. $\mathfrak{M}$이 $T$의 모형이고 $\vec{a}$가 그 정의역의 원소의 길이 $n$인 열이라 하자. $\mathfrak{M}$은 $T_0$의 모형이기도 하다. $\mathfrak{M} \models (\bigwedge_{i=1}^{k} A_i)[\vec{a}]$이면서 $\mathfrak{M} \not\models B[\vec{a}]$이면 $\vec{a}$가 $A_1, \dots, A_k$와 $\neg B$를, 따라서 $\Psi_0$의 모든 원소를 만족시키게 되어 모순이다. 그래서 $\mathfrak{M} \models (\bigwedge_{i=1}^{k} A_i \to B)[\vec{a}]$이고, 이것이 모든 $\vec{a}$에서 성립하므로 원소를 넣은 논리식의 (4)의 (ii)에 의해 (나)의 문장이 $\mathfrak{M}$에서 참이다.
:::

## 예시와 반례

:::example[얼마든지 큰 원소를 찾는 조건]
$L = L_A$, $T = \operatorname{Th}(\mathfrak{N})$, $n = 1$이라 하고, [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항 $\underline{k}$로
$$
\Phi = \{\underline{k} \mathrel{\dot{<}} x_1 : k \in \mathbb{Z}_{\ge 0}\}
$$
이라 합시다. $\Phi$의 유한 부분집합에 나오는 $k$는 유한 개이므로, 그 모두보다 큰 정수 $a$가 $\mathfrak{N}$에서 그 유한 부분집합의 모든 원소를 만족시킵니다. (4)에 의해 $T$의 가산 모형 $\mathfrak{M}$과 그 원소 $a$로서 모든 $k$에서 $\mathfrak{M} \models (\underline{k} \mathrel{\dot{<}} x_1)[a]$인 것이 있습니다. 그런 원소는 $\mathfrak{N}$에 없습니다. 동형사상은 원소를 넣은 논리식의 만족을 지키므로(원소를 넣은 논리식의 (9)의 (ii)) $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아닙니다.
:::

:::counterexample[유한 부분집합은 모두 만족시킬 수 있지만 그 모형 안에서는 전체를 만족시킬 수 없는 집합]
앞의 $\Phi$와 $\mathfrak{N}$에서 보듯, $\Phi$의 유한 부분집합이 모두 한 모형 $\mathfrak{N}$에서 어떤 원소로 만족되어도 $\Phi$ 전체를 만족시키는 원소가 $\mathfrak{N}$에 있다는 결론은 나오지 않습니다. 모든 정수 $k \ge 0$보다 큰 정수는 없기 때문입니다. (3)과 (4)는 모형을 바꾸는 것을 허락합니다.
:::

:::example[유한 개의 조건만 쓰이는 귀결]
$L = \{R\}$이고 $R$이 $1$자리 관계 기호, $T = \emptyset$이라 합시다. $n = 2$이고
$$
\Phi = \{R x_1,\ x_1 \doteq x_2\} \cup \Gamma_\infty
$$
이면($\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것), $\Phi$를 만족시키는 모든 $\langle a_1, a_2 \rangle$에서 $R x_2$가 성립합니다. (5)는 $\Phi$의 유한 개만으로 충분하다고 말하고, 실제로
$$
\begin{aligned}
\emptyset \models \forall x_1 \forall x_2 \bigl(&(R x_1 \land x_1 \doteq x_2) \\
&\to R x_2\bigr)
\end{aligned}
$$
입니다. $\Gamma_\infty$의 원소는 하나도 필요하지 않습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 매개 상수를 $\rho(\mathfrak{a}_m) = f^0_m$으로, 나머지 기호는 그대로 두면 무엇이 잘못되는가?]
$M$이 상수 기호 $f^0_m$을 원소로 가지면 $\mathfrak{a}_m$과 $f^0_m$이 같은 기호로 옮겨져 $\rho$가 단사가 아닙니다. 예컨대 문장 $\neg\, f^0_1 \doteq \mathfrak{a}_1$은 만족가능하지만 옮긴 문장 $\neg\, f^0_1 \doteq f^0_1$은 만족 불가능합니다.
:::

:::check[(4)에서 $n = 0$이면 무엇을 말하는가?]
길이 $0$인 열은 빈 기호열 하나이고 $0$-논리식은 문장입니다. 그래서 (4)는 문장의 집합 $T \cup \Phi$의 유한 부분집합이 모두 만족가능하면 $T \cup \Phi$가 가산 모형을 갖는다는 것, 곧 [[compactness-theorem|콤팩트성 정리 (1차 논리)]]의 (1)과 같은 말이 됩니다.
:::

:::check[(5)의 (나)에서 $k = 0$일 수 있는 것은 언제인가?]
$k = 0$이면 $\bigwedge_{i=1}^{0} A_i$는 $\top$이므로 (나)는 $T \models \forall x_1 \cdots \forall x_n (\top \to B)$입니다. 이것은 $T$의 모든 모형에서 모든 열이 $B$를 만족시킨다는 것과 같고, $\Phi$의 조건을 하나도 쓰지 않는 경우입니다.
:::
