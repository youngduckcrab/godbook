---
title: 닫힌 항 구조
title_en: Term Model
aliases: [항 모형, 닫힌 항의 구조, 닫힌 항 모형, term model, term structure]
kind: definition
field: logic-foundations
msc: ["03C07", "03B10"]
level: undergrad
summary: L(𝔞)-문장의 집합 Γ 에 대해, 닫힌 L(𝔞)-항 전체를 정의역으로 하고 항 기호 f 를 "닫힌 항들 앞에 f 를 붙이는 함수"로, 관계 기호 R 을 "R t₁…t_k 가 Γ 의 원소인 항의 열 전체"로 해석한 구조를 닫힌 항 구조 𝔗_Γ 라 한다. 닫힌 항의 값은 그 항 자신이고, 그래서 이 구조는 덮인 구조이며, 원자 문장 R t₁…t_k 는 Γ 의 원소일 때 참이다. 같음 t₁ ≐ t₂ 는 두 항이 기호열로 같을 때만 참이다.
requires: [first-order-language, term-and-first-order-formula, string-of-symbols, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, formulas-of-countable-language-are-countable, recursion-theorem, henkin-set, henkin-extension-lemma, satisfiable-implies-consistent, number-of-functions]
sources:
  - ref: open-logic-project-text
    loc: "Construction of a Model 절, 설명 글, Definition defn:termmodel, Lemma lem:val-in-termmodel, Proposition prop:quant-termmodel 과 그 증명, content/first-order-logic/completeness/construction-of-model.tex:15–154; Covered Structures for First-order Languages 절, Definition (Value of closed terms) 와 Definition (Covered structure), content/first-order-logic/syntax-and-semantics/covered-structures.tex:17–34; Identity 절, 첫 설명 글, content/first-order-logic/completeness/identity.tex:12–24"
    checked: original
    note: "construction-of-model.tex 는 FOL 태그를 켠 판을 읽었다. 정의는 출처의 Definition defn:termmodel(37–61행, 'term model' M(Γ*))과 같은 해석이다. 출처는 Γ* 를 완전하고 무모순이며 포화된 집합으로 두고 정의하며, 정의역은 언어 L 의 닫힌 항 전체다(앞의 설명 글 15–34행은 이를 상수를 더한 언어 L′ 의 닫힌 항 전체라고 적는다). 이 항목은 Γ 를 L(𝔞)-문장의 아무 집합으로 두고 정의하며, 정의역은 닫힌 L(𝔞)-항 전체다. 출처는 상수 c 의 해석을 c 자신으로 둔다(46–47행). 이 항목에서는 0자리 항 기호 c 의 해석이 빈 기호열에서 닫힌 항 ⟨c⟩ 로 가는 함수이고, c^𝔗 = ⟨c⟩ 이다. (2)는 출처의 Lemma lem:val-in-termmodel(78–96행)이고 증명도 닫힌 항에 대한 귀납이다. (3)의 양화 문장의 판정은 출처의 Proposition prop:quant-termmodel(116–125행)이고, 출처의 증명(127–154행)은 할당 s 의 s(x) 가 닫힌 항이라는 것을 직접 쓴다. 이 항목은 덮인 구조이므로 대입 보조정리 (6)을 쓴다. 출처의 설명 글(100–114행)도 이 구조가 'covered' 라는 것이 그 판정의 이유라고 적는다. 덮인 구조의 정의는 출처의 covered-structures.tex:31–34 이다. (4)의 같음에 관한 진술과 반례 '$\\forall x \\forall y\\, x \\doteq y$를 원소로 갖는 헨킨 집합'의 생각은 출처의 Identity 절 첫 설명 글(identity.tex:12–24)이 적는 것이다: 'if t and t′ are different terms, their values in the term model … are different, and so t = t′ is false'. 반례의 문장 ∀x∀y x≐y 는 출처의 Identity 절 끝 글(identity.tex:193–203)이 원소가 하나인 정의역에서만 참인 무모순 문장으로 드는 것이고, 같은 글은 항 구조가 늘 'enumerable and infinite' 라고 적는다. 출처는 같음이 없는 문장에 대해 진리 보조정리를 이 구조에서 먼저 증명하고(construction-of-model.tex:163–260) 같음은 몫 구조로 따로 하며, 이 강의는 진리 보조정리를 몫 구조에서 한 번만 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(증인 번호의 고르지 않는 정의, Γ ⊆ Sent_L 의 경계)"
updated: 2026-12-16
---

:::statement
언어, $L(\mathfrak{a})$, 항 기호, 관계 기호, 자리수, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, 닫힌 항, $\mathrm{CTrm}_M$, $\operatorname{cat}$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 기호열, $X^*$, $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$는 [[string-of-symbols|기호열]]의 것이고, $D^{\{1, \dots, k\}}$는 [[number-of-functions|함수의 개수]]의 것이다. 구조와 그 표기 $f^{\mathfrak{M}}$, $c^{\mathfrak{M}}$은 [[structure-for-a-language|L-구조]]의 것이고, 닫힌 항의 값 $t^{\mathfrak{M}}$과 문장의 참 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 덮인 구조는 [[substitution-lemma|대입 보조정리]]의 (6)의 것이다. 아래에서 $L$은 언어이고 $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이다.

**닫힌 항 구조.** $D = \mathrm{CTrm}_{L(\mathfrak{a})}$로 둔다. 정의역이 $L(\mathfrak{a})$인 함수 $I_\Gamma$를 다음과 같이 정한다.
- $L(\mathfrak{a})$의 $k$자리 항 기호 $f$(함수 기호이거나 매개 상수)에서 $I_\Gamma(f)$는 $D^{\{1, \dots, k\}}$의 원소 $w$를 $\langle f \rangle \frown \operatorname{cat}(w)$로 보내는 함수이다. 곧 $t_1, \dots, t_k \in D$에서 $I_\Gamma(f)(\langle t_1, \dots, t_k \rangle) = f t_1 \dots t_k$이다.
- $L$의 $k$자리 관계 기호 $R$에서
  $$
  \begin{aligned}
  I_\Gamma(R) = \{&w \in D^{\{1, \dots, k\}} : \\
  &\langle R \rangle \frown \operatorname{cat}(w) \in \Gamma\}
  \end{aligned}
  $$
  이다. 곧 $\langle t_1, \dots, t_k \rangle \in I_\Gamma(R)$인 것은 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다.

$(D, I_\Gamma)$를 $\Gamma$의 **닫힌 항 구조**(term model)라 하고 $\mathfrak{T}_\Gamma$로 쓴다.

다음이 성립한다.

1. (구조) $\mathfrak{T}_\Gamma$는 $L(\mathfrak{a})$-구조이다. $k \ge 1$인 $k$자리 항 기호 $f$와 $t_1, \dots, t_k \in D$에서 $f^{\mathfrak{T}_\Gamma}(t_1, \dots, t_k) = f t_1 \dots t_k$이고, $0$자리 항 기호 $c$에서 $c^{\mathfrak{T}_\Gamma} = \langle c \rangle$이다. 정의역 $D$는 가산 무한이다.
2. (닫힌 항의 값) 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $t^{\mathfrak{T}_\Gamma} = t$이다.
3. (덮인 구조) $\mathfrak{T}_\Gamma$는 덮인 구조이다. 그래서 변수 $x$와 $\operatorname{FV}(A) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식 $A$에서, $\mathfrak{T}_\Gamma \models \forall x A$인 것은 정확히 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\mathfrak{T}_\Gamma \models A(t/x)$일 때이고, $\mathfrak{T}_\Gamma \models \exists x A$인 것은 정확히 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\mathfrak{T}_\Gamma \models A(t/x)$일 때이다.
4. (원자 문장) $t_1, \dots, t_k$가 닫힌 $L(\mathfrak{a})$-항이라 하자.
   - (i) $R$이 $L$의 $k$자리 관계 기호($k \ge 0$)이면, $\mathfrak{T}_\Gamma \models R t_1 \dots t_k$인 것은 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다.
   - (ii) $\mathfrak{T}_\Gamma \models t_1 \doteq t_2$인 것은 정확히 $t_1 = t_2$(기호열로서 같다)일 때이다.
   - (iii) $\mathfrak{T}_\Gamma \not\models \bot$이다.
:::

:::english
Let $L$ be a language and $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$. Put $D = \mathrm{CTrm}_{L(\mathfrak{a})}$. For a $k$-place term symbol $f$ of $L(\mathfrak{a})$, let $I_\Gamma(f)$ send $w \in D^{\{1, \dots, k\}}$ to $\langle f \rangle \frown \operatorname{cat}(w)$, so that $I_\Gamma(f)(\langle t_1, \dots, t_k \rangle) = f t_1 \dots t_k$. For a $k$-place relation symbol $R$ of $L$, let $I_\Gamma(R)$ be the set of $w \in D^{\{1, \dots, k\}}$ with $\langle R \rangle \frown \operatorname{cat}(w) \in \Gamma$, so that $\langle t_1, \dots, t_k \rangle \in I_\Gamma(R)$ iff $R t_1 \dots t_k \in \Gamma$. The structure $\mathfrak{T}_\Gamma = (D, I_\Gamma)$ is the **term model** of $\Gamma$.

1. $\mathfrak{T}_\Gamma$ is an $L(\mathfrak{a})$-structure, $f^{\mathfrak{T}_\Gamma}(t_1, \dots, t_k) = f t_1 \dots t_k$ for $k \ge 1$, and $c^{\mathfrak{T}_\Gamma} = \langle c \rangle$ for a $0$-place term symbol $c$. Its domain is countably infinite.
2. $t^{\mathfrak{T}_\Gamma} = t$ for every closed $L(\mathfrak{a})$-term $t$.
3. $\mathfrak{T}_\Gamma$ is covered. Hence, if $\operatorname{FV}(A) \subseteq \{x\}$, then $\mathfrak{T}_\Gamma \models \forall x A$ iff $\mathfrak{T}_\Gamma \models A(t/x)$ for every closed $L(\mathfrak{a})$-term $t$, and $\mathfrak{T}_\Gamma \models \exists x A$ iff $\mathfrak{T}_\Gamma \models A(t/x)$ for some closed $L(\mathfrak{a})$-term $t$.
4. For closed $L(\mathfrak{a})$-terms $t_1, \dots, t_k$: (i) if $R$ is a $k$-place relation symbol of $L$ ($k \ge 0$), then $\mathfrak{T}_\Gamma \models R t_1 \dots t_k$ iff $R t_1 \dots t_k \in \Gamma$; (ii) $\mathfrak{T}_\Gamma \models t_1 \doteq t_2$ iff $t_1 = t_2$ as strings; (iii) $\mathfrak{T}_\Gamma \not\models \bot$.
:::

## 직관

무모순인 집합의 모형을 만들려면 정의역에 무엇을 넣을지부터 정해야 합니다. 손에 쥔 것은 기호뿐이므로, 기호로 만든 닫힌 항 자신을 정의역의 원소로 씁니다. 그러면 함수 기호의 해석은 저절로 정해집니다. 항 $t_1, \dots, t_k$에 $f$를 "적용한" 결과는 기호열 $f t_1 \dots t_k$입니다. 이렇게 하면 (2)처럼 닫힌 항의 값이 그 항 자신이 되어, 항을 계산하는 일이 아무것도 하지 않는 일이 됩니다.

관계 기호의 해석은 $\Gamma$에 맡깁니다. $R t_1 \dots t_k$가 $\Gamma$의 원소이면 $t_1, \dots, t_k$가 $R$의 관계에 있다고 정합니다. 그래서 (4)의 (i)처럼 관계 기호로 된 원자 문장은 $\Gamma$가 말하는 대로 참과 거짓이 정해집니다.

정의역의 모든 원소가 닫힌 항이므로 이 구조는 덮인 구조이고, "모든 것"과 "어떤 것"을 닫힌 항 하나하나에 대한 말로 바꿀 수 있습니다. [[henkin-set|헨킨 집합]]의 (8), (9)가 원소의 말로 같은 꼴을 하고 있으므로, $\Gamma$가 헨킨 집합이면 양화 문장에서도 "참"과 "$\Gamma$의 원소"가 맞아떨어지리라 기대할 수 있습니다.

남는 문제는 같음 기호입니다. (4)의 (ii)에 의해 $t_1 \doteq t_2$는 두 항이 기호열로 같을 때만 참인데, $\Gamma$는 $\mathfrak{a}_1 \doteq \mathfrak{a}_2$처럼 다른 두 항이 같다고 말할 수 있습니다. 아래 반례가 그런 경우이고, 다음 항목은 $\Gamma$가 같다고 말하는 항들을 하나로 묶어 이 문제를 해결합니다.

## 성질의 증명

:::proof
**(1)** $D \subseteq \Sigma^*$이므로 [[string-of-symbols|기호열]]의 (9)에 의해 $D^{\{1, \dots, k\}} \subseteq (\Sigma^*)^*$이고, $\operatorname{cat}(w)$가 정해진다. [[string-of-symbols|기호열]]의 (2)에 의해 $D^{\{1, \dots, k\}}$의 원소는 $t_1, \dots, t_k \in D$의 $\langle t_1, \dots, t_k \rangle$이고($k = 0$이면 $\varepsilon$), [[term-and-first-order-formula|항과 1차 논리식]]의 (1)에 의해 $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$이므로 $\langle f \rangle \frown \operatorname{cat}(w) = f t_1 \dots t_k$이다. 같은 항목의 (5)에 의해 $t_1, \dots, t_k$가 닫힌 항이면 $f t_1 \dots t_k$는 닫힌 $L(\mathfrak{a})$-항, 곧 $D$의 원소이다. 그래서 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $I_\Gamma(f)$는 $D^{\{1, \dots, k\}}$에서 $D$로의 함수이다. $I_\Gamma(R)$은 조건으로 정한 $D^{\{1, \dots, k\}}$의 부분집합이다. 같은 항목의 (5)에 의해 $\langle \mathfrak{a}_1 \rangle \in D$이므로 $D$는 공집합이 아니다. 따라서 $\mathfrak{T}_\Gamma$는 [[structure-for-a-language|L-구조]]의 정의를 만족하는 $L(\mathfrak{a})$-구조이다.

$k \ge 1$이면 해석의 표기에 의해 $f^{\mathfrak{T}_\Gamma}(t_1, \dots, t_k) = I_\Gamma(f)(\langle t_1, \dots, t_k \rangle) = f t_1 \dots t_k$이다. $0$자리 항 기호 $c$에서 $c^{\mathfrak{T}_\Gamma} = I_\Gamma(c)(\varepsilon) = \langle c \rangle \frown \operatorname{cat}(\varepsilon) = \langle c \rangle$이다. $D$가 가산 무한이라는 것은 [[formulas-of-countable-language-are-countable|가산 언어의 논리식은 가산]]의 (5)이다.

**(2)** $S = \{t \in \mathrm{CTrm}_{L(\mathfrak{a})} : t^{\mathfrak{T}_\Gamma} = t\}$로 둔다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)과 이 항목의 (1)에 의해 $0$자리 항 기호 $c$에서 $\langle c \rangle^{\mathfrak{T}_\Gamma} = c^{\mathfrak{T}_\Gamma} = \langle c \rangle$이므로 $\langle c \rangle \in S$이다. $k \ge 1$인 $k$자리 항 기호 $f$와 $S$의 원소 $t_1, \dots, t_k$에서, 같은 항목의 (1)과 이 항목의 (1)에 의해
$$
\begin{aligned}
(f t_1 \dots t_k)^{\mathfrak{T}_\Gamma} &= f^{\mathfrak{T}_\Gamma}(t_1^{\mathfrak{T}_\Gamma}, \dots, t_k^{\mathfrak{T}_\Gamma}) \\
&= f^{\mathfrak{T}_\Gamma}(t_1, \dots, t_k) \\
&= f t_1 \dots t_k
\end{aligned}
$$
이므로 $f t_1 \dots t_k \in S$이다. 곧 $S$는 닫힌 항을 만드는 규칙에 대해 닫혀 있다. [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $\mathrm{CTrm}_{L(\mathfrak{a})}$는 이 규칙에 대해 닫힌 가장 작은 집합이므로 $\mathrm{CTrm}_{L(\mathfrak{a})} \subseteq S$이다. 곧 모든 닫힌 항 $t$에서 $t^{\mathfrak{T}_\Gamma} = t$이다.

**(3)** $D$의 원소 $t$는 닫힌 $L(\mathfrak{a})$-항이고 (2)에 의해 $t = t^{\mathfrak{T}_\Gamma}$이므로 닫힌 항의 값이다. 곧 $\mathfrak{T}_\Gamma$는 덮인 구조이고, 양화 문장의 판정은 [[substitution-lemma|대입 보조정리]]의 (6)이다.

**(4)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $R t_1 \dots t_k$, $t_1 \doteq t_2$, $\bot$은 문장이다. $s$가 $D$ 위의 할당이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)과 (2)에 의해 $t_i^{\mathfrak{T}_\Gamma}[s] = t_i^{\mathfrak{T}_\Gamma} = t_i$이다.

(i) [[satisfaction-in-a-structure|항의 값과 만족]]의 정의에 의해 $\mathfrak{T}_\Gamma \models R t_1 \dots t_k[s]$인 것은 정확히 $\langle t_1, \dots, t_k \rangle \in I_\Gamma(R)$일 때이고, $I_\Gamma(R)$의 정의와 (1)의 계산에 의해 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다. 이 조건은 $s$에 기대지 않으므로, 만족은 자유변수의 값으로 정해진다의 (3)에 의해 $\mathfrak{T}_\Gamma \models R t_1 \dots t_k$인 것은 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다.

(ii) 같은 정의에 의해 $\mathfrak{T}_\Gamma \models t_1 \doteq t_2[s]$인 것은 정확히 $t_1^{\mathfrak{T}_\Gamma}[s] = t_2^{\mathfrak{T}_\Gamma}[s]$, 곧 $t_1 = t_2$일 때이고, (i)과 같이 $s$에 기대지 않는다.

(iii)은 만족은 자유변수의 값으로 정해진다의 (4)의 (i)이다.
:::

## 예시와 반례

:::example[관계 기호 하나와 원자 문장 하나]
$L = \{R\}$이고 $R$이 한 자리 관계 기호이며 $\Gamma = \{R \mathfrak{a}_1\}$이라 합시다. $L(\mathfrak{a})$의 항 기호는 매개 상수뿐이므로 $D$는 $\langle \mathfrak{a}_n \rangle$ ($n \in \mathbb{N}$) 전체이고, $I_\Gamma(R) = \{\langle \langle \mathfrak{a}_1 \rangle \rangle\}$입니다. (4)의 (i)에 의해 $\mathfrak{T}_\Gamma \models R \mathfrak{a}_1$이고 $\mathfrak{T}_\Gamma \not\models R \mathfrak{a}_2$입니다. (3)에 의해 $t = \langle \mathfrak{a}_1 \rangle$이 있으므로 $\mathfrak{T}_\Gamma \models \exists x R x$이고, $t = \langle \mathfrak{a}_2 \rangle$에서 거짓이므로 $\mathfrak{T}_\Gamma \not\models \forall x R x$입니다($x$는 변수).

$\Gamma$는 $R \mathfrak{a}_2$도 $\neg R \mathfrak{a}_2$도 원소로 갖지 않으므로 완전하지 않지만, 닫힌 항 구조는 이런 $\Gamma$에도 정해집니다. 원소로 없는 관계 기호의 원자 문장은 이 구조에서 거짓이 됩니다.
:::

:::example[함수 기호가 있는 언어]
$L = \{c, f\}$이고 $c$가 상수 기호, $f$가 한 자리 함수 기호라 합시다. 닫힌 $L(\mathfrak{a})$-항에는 $\langle c \rangle$, $f c$, $f f c$, $\langle \mathfrak{a}_1 \rangle$, $f \mathfrak{a}_1$ 등이 있습니다. $\mathfrak{T}_\Gamma$에서 $c^{\mathfrak{T}_\Gamma} = \langle c \rangle$이고 $f^{\mathfrak{T}_\Gamma}(\langle c \rangle) = f c$이며, (2)의 계산처럼 $(f f c)^{\mathfrak{T}_\Gamma} = f^{\mathfrak{T}_\Gamma}(f c) = f f c$입니다. 함수 기호의 해석은 $\Gamma$에 기대지 않습니다. 예를 들어 $\Gamma$가 $f c \doteq c$를 원소로 가져도 $f^{\mathfrak{T}_\Gamma}(\langle c \rangle) = f c \ne \langle c \rangle$이고, (4)의 (ii)에 의해 $\mathfrak{T}_\Gamma \not\models f c \doteq c$입니다.
:::

:::counterexample[$\forall x \forall y\, x \doteq y$를 원소로 갖는 헨킨 집합]
$\Gamma$가 헨킨 집합이어도 $\mathfrak{T}_\Gamma$는 $\Gamma$의 모형이 아닐 수 있습니다. $L = \emptyset$으로 두고 $x = x_1$, $y = x_2$라 합시다. $L$-문장 $\forall x \forall y\, x \doteq y$는 정의역이 $\{0\}$인 $\emptyset$-구조 $(\{0\}, \emptyset)$에서 참이므로([[henkin-set|헨킨 집합]]의 첫 예와 같은 계산이다), [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 $\{\forall x \forall y\, x \doteq y\}$는 무모순입니다. [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (3)에 의해 이것을 포함하는 헨킨 집합 $\Gamma^*$가 있습니다.

[[henkin-set|헨킨 집합]]의 (8)을 $E = \forall y\, x \doteq y$, $t = \langle \mathfrak{a}_1 \rangle$에 쓰면 대입의 정의에 의해 $E(\mathfrak{a}_1/x) = \forall y\, \mathfrak{a}_1 \doteq y \in \Gamma^*$이고, 다시 (8)을 $y$와 $t = \langle \mathfrak{a}_2 \rangle$에 쓰면 $\mathfrak{a}_1 \doteq \mathfrak{a}_2 \in \Gamma^*$입니다. 그러나 [[first-order-language|1차 언어]]의 (1)에 의해 $\mathfrak{a}_1 \ne \mathfrak{a}_2$이므로 $\langle \mathfrak{a}_1 \rangle \ne \langle \mathfrak{a}_2 \rangle$이고, (4)의 (ii)에 의해 $\mathfrak{T}_{\Gamma^*} \not\models \mathfrak{a}_1 \doteq \mathfrak{a}_2$입니다. 그래서 $\mathfrak{T}_{\Gamma^*}$는 $\Gamma^*$의 모형이 아니고, 처음의 문장 $\forall x \forall y\, x \doteq y$도 이 구조에서 거짓입니다.
:::

## 확인 질문

:::check[$\Gamma = \emptyset$이면 $\mathfrak{T}_\emptyset$에서 참인 원자 문장은 무엇인가?]
$I_\emptyset(R)$은 모든 관계 기호 $R$에서 공집합이므로 $R t_1 \dots t_k$ 꼴은 모두 거짓이고, $\bot$도 거짓입니다. 참인 원자 문장은 같은 닫힌 항 $t$의 $t \doteq t$ 꼴뿐입니다((4)의 (ii)).
:::

:::check[$\mathfrak{T}_\Gamma$에서 참인 $L(\mathfrak{a})$-문장 전체의 집합은 헨킨 집합인가?]
그렇습니다. (3)에 의해 $\mathfrak{T}_\Gamma$는 덮인 $L(\mathfrak{a})$-구조이므로 [[henkin-set|헨킨 집합]]의 (10)에 의해 $\Gamma_{\mathfrak{T}_\Gamma}$는 헨킨 집합입니다. $\Gamma$가 무엇이든, 심지어 모순인 집합이어도 그렇습니다. 다만 이 집합이 $\Gamma$를 포함한다는 보장은 없습니다(앞의 반례).
:::
