---
title: 단순 유형
title_en: Simple Types and Typed Lambda Terms
aliases: [단순 유형 람다 계산, 유형 맥락, 유형 판단, 유형 규칙, 유형을 갖는 항, simple type, simply typed lambda calculus, typing context, typing judgment, typable term]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 명제 논리식을 유형으로 쓰고, 변수의 유형을 적은 맥락 아래에서 람다 항이 유형을 갖는다는 것을 변수, 상수, 추상화, 적용의 네 규칙에 대해 닫힌 가장 작은 집합으로 정의한다. 상수가 가질 수 있는 유형은 따로 정해 준다. 규칙에 대한 귀납, 상수의 유형을 늘릴 때의 단조성, 빈 맥락에서 유형을 갖는 항이 닫힌 항이라는 것을 보이고, 세 닫힌 항의 유형을 구한다.
requires: [propositional-formula, string-of-symbols, lambda-term, free-variables-of-a-lambda-term, named-abstraction, closure-under-operations]
sources:
  - ref: selinger-lambda-calculus
    loc: "6.1절 Simple types and simply-typed terms, Table 4, p.51–53"
    checked: original
    note: "출처의 유형은 기본 유형에서 →, ×, 1 로 만들고, 항은 묶는 변수에 유형을 적은 λx^A.M 과 쌍, 사영, ∗ 를 갖는다. 이 항목은 명제 논리식을 유형으로 쓰고, 항에 유형을 적지 않으며, 쌍 대신 유형을 정해 줄 수 있는 상수를 둔다. 출처의 맥락은 서로 다른 변수에 유형을 붙인 열이고 순서를 바꾸어도 된다고 하며, 이 항목의 맥락은 n 번째 자리가 변수 v_n 의 유형인 기호열이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean:38–62"
    checked: original
    note: "Ty 가 유형, Typing 이 유형 규칙이다. 이 출처도 항에 유형을 적지 않는다. 규칙은 var, abs, app 셋이고, 유형은 기본 유형과 화살표로 만든다."
  - ref: open-logic-project-text
    loc: "Types 절, Definition 과 그 앞뒤, content/proof-theory/propositions-as-types/types.tex:19–86"
    checked: original
    note: "출처는 자연연역의 증명 항에 맥락에 대한 유형을 재귀로 정하고, 추상화가 묶는 변수에 유형을 적어 항마다 유형이 많아야 하나이게 한다. 유형이 논리식이라는 것은 이 항목과 같다. 쌍, 사영, 끼워 넣기, 경우 나누기, 거짓에서 나오는 항은 출처에서 따로 있는 꼴의 항이다."
  - ref: plfa
    loc: "Lambda 장, Syntax of types 절, src/plfa/part2/Lambda.lagda.md:958–980; Typing judgment 절, 1135–1201"
    checked: original
    note: "출처의 유형은 자연수의 유형과 화살표로 만들고, 항에 유형을 적지 않는다. 변수, 추상화, 적용의 규칙은 이 항목의 것과 같고, 자연수와 고정점의 규칙이 더 있다. 맥락은 이름에 유형을 붙여 늘어놓은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, 그 전체의 집합 $\mathrm{Frm}$, 명제 변수 $p_n$, 조건문 $(A \to B)$는 [[propositional-formula|명제 논리식]]의 것이고, 기호열, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, 이어 붙이기는 [[string-of-symbols|기호열]]의 것이다. 수, 변수 $v_n$, 상수 $\mathsf{c}_n$, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, 순수한 항은 람다 항 항목의 것이고, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. 규칙과 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $M$, $N$은 항이고 $n$, $k$는 수이다.

**유형.** 이 단원에서 논리식을 **단순 유형**(simple type), 줄여서 **유형**이라고도 부른다. $(A \to B)$ 꼴의 유형을 **화살표 유형**이라 하고, 그 꼴이 아닌 유형을 화살표가 아닌 유형이라 한다. $A$, $B$, $C$와 첨자를 붙인 것은 유형이다. 바깥 괄호를 생략하고 화살표는 오른쪽부터 묶는다. 곧
$$
\begin{aligned}
&B_1 \to B_2 \to \cdots \to B_k \to A \\
&= (B_1 \to (B_2 \to \cdots \\
&\qquad (B_k \to A) \cdots))
\end{aligned}
$$
이고, $k = 0$이면 이것은 $A$이다.

**유형 맥락.** $\mathrm{Frm}$ 위의 기호열 $\Gamma \in \mathrm{Frm}^*$를 **유형 맥락**(typing context), 줄여서 **맥락**이라 한다. $n < \operatorname{len}(\Gamma)$인 수 $n$에 대하여 $\Gamma_n = \Gamma(n + 1)$로 쓰고, 이것을 $\Gamma$가 변수 $v_n$에 주는 유형으로 읽는다. $A \cdot \Gamma = \langle A \rangle \frown \Gamma$로 쓴다. 곧 $\operatorname{len}(A \cdot \Gamma) = \operatorname{len}(\Gamma) + 1$이고
$$(A \cdot \Gamma)_0 = A, \quad (A \cdot \Gamma)_{n+1} = \Gamma_n$$
이다($n < \operatorname{len}(\Gamma)$).

**상수의 유형.** 함수 $\mathcal{T} : \mathbb{Z}_{\ge 0} \to \mathscr{P}(\mathrm{Frm})$을 **상수의 유형 배정**이라 하고, $\mathcal{T}(n)$의 원소를 $\mathcal{T}$가 상수 $\mathsf{c}_n$에 허락하는 유형으로 읽는다. $\mathcal{T}(n)$은 공집합이어도 되고 원소가 여럿이어도 된다.

**유형 판단.** $J = \mathrm{Frm}^* \times \Lambda \times \mathrm{Frm}$의 원소를 **유형 판단**(typing judgment)이라 한다. $J$의 부분집합
$$
\begin{aligned}
B_{\mathcal{T}} = {} &\{(\Gamma, v_n, \Gamma_n) : n < \operatorname{len}(\Gamma)\} \\
&\cup \{(\Gamma, \mathsf{c}_n, A) : A \in \mathcal{T}(n)\}
\end{aligned}
$$
와, 다음 두 꼴의 규칙 전체의 집합 $R_{\to}$를 둔다($\Gamma$는 맥락이다).
- 전제가 $(A \cdot \Gamma, M, B)$이고 결론이 $(\Gamma, \lambda M, A \to B)$인 규칙
- 전제가 차례로 $(\Gamma, M, A \to B)$, $(\Gamma, N, A)$이고 결론이 $(\Gamma, MN, B)$인 규칙

$(\Gamma, M, A) \in \operatorname{Clo}_{R_{\to}}(B_{\mathcal{T}})$인 것을
$$\Gamma \vdash_{\mathcal{T}} M : A$$
로 쓰고, 맥락 $\Gamma$에서 $M$이 **유형 $A$를 갖는다**고 한다. 모든 $n$에서 $\mathcal{T}(n) = \emptyset$일 때는 $\Gamma \vdash M : A$로 쓴다. 어떤 맥락 $\Gamma$와 유형 $A$에서 $\Gamma \vdash_{\mathcal{T}} M : A$이면 $M$이 $\mathcal{T}$에 대해 **유형을 갖는다**(typable)고 한다.

다음이 성립한다. $\Gamma$는 맥락이고 $\mathcal{T}$, $\mathcal{T}'$은 상수의 유형 배정이다.

1. (네 규칙)
   - (i) $n < \operatorname{len}(\Gamma)$이면 $\Gamma \vdash_{\mathcal{T}} v_n : \Gamma_n$이다.
   - (ii) $A \in \mathcal{T}(n)$이면 $\Gamma \vdash_{\mathcal{T}} \mathsf{c}_n : A$이다.
   - (iii) $A \cdot \Gamma \vdash_{\mathcal{T}} M : B$이면 $\Gamma \vdash_{\mathcal{T}} \lambda M : A \to B$이다.
   - (iv) $\Gamma \vdash_{\mathcal{T}} M : A \to B$이고 $\Gamma \vdash_{\mathcal{T}} N : A$이면 $\Gamma \vdash_{\mathcal{T}} MN : B$이다.
2. (유형에 대한 귀납) $Q \subseteq J$가 $B_{\mathcal{T}}$를 포함하고, $R_{\to}$의 규칙 가운데 전제가 모두 $\operatorname{Clo}_{R_{\to}}(B_{\mathcal{T}})$와 $Q$에 드는 것의 결론을 원소로 가지면, $\Gamma \vdash_{\mathcal{T}} M : A$인 모든 $(\Gamma, M, A)$가 $Q$의 원소이다.
3. (상수의 유형을 늘리기) 모든 $n$에서 $\mathcal{T}(n) \subseteq \mathcal{T}'(n)$이면, $\Gamma \vdash_{\mathcal{T}} M : A$일 때마다 $\Gamma \vdash_{\mathcal{T}'} M : A$이다. $\Gamma \vdash M : A$인 것은 정확히 $M$이 순수한 항이고 $\Gamma \vdash_{\mathcal{T}} M : A$일 때이다.
4. (자유 변수) $\Gamma \vdash_{\mathcal{T}} M : A$이면 $\operatorname{FV}(M)$의 모든 원소는 $\operatorname{len}(\Gamma)$보다 작다. 특히 $\varepsilon \vdash_{\mathcal{T}} M : A$이면 $M$은 닫힌 항이다.
5. (세 닫힌 항) 모든 맥락 $\Gamma$와 유형 $A$, $B$, $C$에서
   $$
   \begin{aligned}
   \Gamma \vdash{} &\mathsf{I} : A \to A, \\
   \Gamma \vdash{} &\mathsf{K} : A \to B \to A, \\
   \Gamma \vdash{} &\mathsf{S} : (A \to B \to C) \\
   &\ \to (A \to B) \to A \to C
   \end{aligned}
   $$
   이다.
:::

:::english
Formulas, the set $\mathrm{Frm}$ of all formulas, propositional variables $p_n$ and conditionals $(A \to B)$ are as in "propositional formula"; strings, the length $\operatorname{len}$, the empty string $\varepsilon$ and concatenation are as in "string of symbols". Numbers, variables $v_n$, constants $\mathsf{c}_n$, lambda terms, the set $\Lambda$ and pure terms are as in "lambda term"; $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$ are as in "named abstraction". Rules and closures are as in "closure under operations". $M$, $N$ are terms and $n$, $k$ are numbers.

**Types.** In this unit a formula is also called a **simple type**, or just a **type**. A type of the form $(A \to B)$ is an **arrow type**; a type not of this form is a non-arrow type. $A$, $B$, $C$, with or without subscripts, are types. Outer parentheses are omitted and arrows associate to the right, that is,
$$
\begin{aligned}
&B_1 \to B_2 \to \cdots \to B_k \to A \\
&= (B_1 \to (B_2 \to \cdots \\
&\qquad (B_k \to A) \cdots)),
\end{aligned}
$$
and for $k = 0$ this is $A$.

**Typing contexts.** A string $\Gamma \in \mathrm{Frm}^*$ over $\mathrm{Frm}$ is called a **typing context**, or just a **context**. For a number $n < \operatorname{len}(\Gamma)$ we write $\Gamma_n = \Gamma(n + 1)$ and read it as the type that $\Gamma$ gives to the variable $v_n$. We write $A \cdot \Gamma = \langle A \rangle \frown \Gamma$; thus $\operatorname{len}(A \cdot \Gamma) = \operatorname{len}(\Gamma) + 1$ and
$$(A \cdot \Gamma)_0 = A, \quad (A \cdot \Gamma)_{n+1} = \Gamma_n$$
for $n < \operatorname{len}(\Gamma)$.

**Types of constants.** A function $\mathcal{T} : \mathbb{Z}_{\ge 0} \to \mathscr{P}(\mathrm{Frm})$ is called an **assignment of types to constants**, and the elements of $\mathcal{T}(n)$ are read as the types that $\mathcal{T}$ allows for the constant $\mathsf{c}_n$. $\mathcal{T}(n)$ may be empty and may have several elements.

**Typing judgments.** An element of $J = \mathrm{Frm}^* \times \Lambda \times \mathrm{Frm}$ is called a **typing judgment**. Consider the subset
$$
\begin{aligned}
B_{\mathcal{T}} = {} &\{(\Gamma, v_n, \Gamma_n) : n < \operatorname{len}(\Gamma)\} \\
&\cup \{(\Gamma, \mathsf{c}_n, A) : A \in \mathcal{T}(n)\}
\end{aligned}
$$
of $J$ and the set $R_{\to}$ of all rules of the following two forms, where $\Gamma$ is a context.
- The premise is $(A \cdot \Gamma, M, B)$ and the conclusion is $(\Gamma, \lambda M, A \to B)$.
- The premises are, in order, $(\Gamma, M, A \to B)$ and $(\Gamma, N, A)$, and the conclusion is $(\Gamma, MN, B)$.

If $(\Gamma, M, A) \in \operatorname{Clo}_{R_{\to}}(B_{\mathcal{T}})$ we write
$$\Gamma \vdash_{\mathcal{T}} M : A$$
and say that $M$ **has type $A$** in the context $\Gamma$. When $\mathcal{T}(n) = \emptyset$ for every $n$ we write $\Gamma \vdash M : A$. If $\Gamma \vdash_{\mathcal{T}} M : A$ for some context $\Gamma$ and some type $A$, we say that $M$ is **typable** with respect to $\mathcal{T}$.

The following hold. $\Gamma$ is a context and $\mathcal{T}$, $\mathcal{T}'$ are assignments of types to constants.

1. (The four rules)
   - (i) If $n < \operatorname{len}(\Gamma)$, then $\Gamma \vdash_{\mathcal{T}} v_n : \Gamma_n$.
   - (ii) If $A \in \mathcal{T}(n)$, then $\Gamma \vdash_{\mathcal{T}} \mathsf{c}_n : A$.
   - (iii) If $A \cdot \Gamma \vdash_{\mathcal{T}} M : B$, then $\Gamma \vdash_{\mathcal{T}} \lambda M : A \to B$.
   - (iv) If $\Gamma \vdash_{\mathcal{T}} M : A \to B$ and $\Gamma \vdash_{\mathcal{T}} N : A$, then $\Gamma \vdash_{\mathcal{T}} MN : B$.
2. (Induction on typing) If $Q \subseteq J$ contains $B_{\mathcal{T}}$, and contains the conclusion of every rule in $R_{\to}$ whose premises all lie in both $\operatorname{Clo}_{R_{\to}}(B_{\mathcal{T}})$ and $Q$, then every $(\Gamma, M, A)$ with $\Gamma \vdash_{\mathcal{T}} M : A$ is an element of $Q$.
3. (Enlarging the types of constants) If $\mathcal{T}(n) \subseteq \mathcal{T}'(n)$ for every $n$, then $\Gamma \vdash_{\mathcal{T}} M : A$ implies $\Gamma \vdash_{\mathcal{T}'} M : A$. $\Gamma \vdash M : A$ holds exactly when $M$ is a pure term and $\Gamma \vdash_{\mathcal{T}} M : A$.
4. (Free variables) If $\Gamma \vdash_{\mathcal{T}} M : A$, then every element of $\operatorname{FV}(M)$ is less than $\operatorname{len}(\Gamma)$. In particular, if $\varepsilon \vdash_{\mathcal{T}} M : A$, then $M$ is closed.
5. (Three closed terms) For all contexts $\Gamma$ and types $A$, $B$, $C$,
   $$
   \begin{aligned}
   \Gamma \vdash{} &\mathsf{I} : A \to A, \\
   \Gamma \vdash{} &\mathsf{K} : A \to B \to A, \\
   \Gamma \vdash{} &\mathsf{S} : (A \to B \to C) \\
   &\ \to (A \to B) \to A \to C.
   \end{aligned}
   $$
:::

## 직관

유형이 없는 람다 계산에서는 어떤 항이든 어떤 항에 적용할 수 있습니다. 함수를 수에 적용하는 것도, 수를 함수에 적용하는 것도 막지 않습니다. 유형은 콘센트와 플러그의 모양 같은 것입니다. $A \to B$는 $A$ 모양의 인수를 꽂으면 $B$ 모양의 결과가 나온다는 표시이고, 적용의 규칙 (iv)는 모양이 맞을 때만 꽂게 합니다.

항이 유형을 갖는지는 그 안의 변수가 무엇인지에 달려 있습니다. $v_0v_1$은 $v_0$이 $A \to B$이고 $v_1$이 $A$일 때 $B$입니다. 그래서 변수의 유형을 적은 목록인 맥락을 왼쪽에 둡니다. 이 강의의 변수는 번호이므로 맥락은 유형을 차례로 늘어놓은 열이면 됩니다. $\lambda$ 안으로 들어가면 새 변수가 $0$번이 되고 나머지 번호가 하나씩 밀리는데, 열의 맨 앞에 유형을 하나 끼워 넣는 $A \cdot \Gamma$가 바로 그 일을 합니다.

유형을 논리식으로 잡은 것이 이상해 보일 수 있습니다. 이 단원에서 뜻이 있는 연결사는 $\to$뿐이고, $\neg$, $\land$, $\lor$가 들어 있는 유형은 $\to$가 맨 바깥에 있지 않으면 명제 변수처럼 더 뜯어보지 않는 유형으로 다룹니다. 유형으로 논리식의 집합을 그대로 쓰면, 규칙 (iii)과 (iv)에서 항을 지우고 읽었을 때 조건문의 도입과 제거가 보입니다.

상수에 유형을 여럿 허락하는 까닭은 상수를 "이미 주어진 재료"로 쓰기 위해서입니다. 같은 재료를 여러 모양으로 쓸 수 있게 하고 싶으면 $\mathcal{T}(n)$에 그 모양을 모두 넣으면 됩니다.

## 성질의 증명

:::idea
유형을 갖는다는 것은 규칙에 대해 닫힌 가장 작은 집합에 드는 것이므로, 닫힘의 일반적인 성질을 번역하면 됩니다.
:::

:::hint
(4)에서 $\lambda M$의 자유 변수 $n$은 $M$의 자유 변수 $n + 1$에서 옵니다. 맥락의 길이도 하나 차이가 납니다.
:::

:::hint
(5)는 안쪽부터 바깥으로 규칙을 한 줄씩 씁니다. $\mathsf{S}$의 안쪽 맥락에서는 $0$번이 마지막 인수입니다.
:::

:::proof
닫힘의 진술을 "닫힘의 (1)"처럼 인용한다. $K_{\mathcal{T}} = \operatorname{Clo}_{R_{\to}}(B_{\mathcal{T}})$로 쓴다.

**(1)** (i)과 (ii)는 $B_{\mathcal{T}} \subseteq K_{\mathcal{T}}$(닫힘의 (1))이고, (iii)과 (iv)는 $K_{\mathcal{T}}$가 $R_{\to}$에 대해 닫혀 있다는 것(닫힘의 (2))이다.

**(2)** 닫힘의 (4)이다.

**(3)** 첫 문장은 $B_{\mathcal{T}} \subseteq B_{\mathcal{T}'}$이므로 닫힘의 (6)에서 나온다. 둘째 문장에서 모든 값이 공집합인 배정을 $\mathcal{T}_0$이라 하자. $\Gamma \vdash_{\mathcal{T}_0} M : A$이면 첫 문장에 의해 $\Gamma \vdash_{\mathcal{T}} M : A$이다. 또 $M$이 순수한 항인 판단 $(\Gamma, M, A)$ 전체의 집합은 $B_{\mathcal{T}_0}$을 포함하고($\mathcal{T}_0$에서는 상수의 판단이 없다), 람다 항의 (6)에 의해 $R_{\to}$에 대해 닫혀 있으므로, (2)에 의해 $M$은 순수한 항이다.

거꾸로 "$M$이 순수한 항이 아니거나 $\Gamma \vdash_{\mathcal{T}_0} M : A$인" 판단 $(\Gamma, M, A)$ 전체의 집합을 $Q$라 하자. 변수의 판단은 (1)의 (i)에 의해, 상수의 판단은 상수가 순수한 항이 아니므로 $Q$에 든다. $(A \cdot \Gamma, M, B) \in Q$라 하자. $\lambda M$이 순수한 항이 아니면 $(\Gamma, \lambda M, A \to B) \in Q$이고, 순수한 항이면 $M$도 그러하므로 $A \cdot \Gamma \vdash_{\mathcal{T}_0} M : B$이고 (1)의 (iii)에 의해 결론이 $Q$에 든다. $(\Gamma, M, A \to B)$와 $(\Gamma, N, A)$가 $Q$에 든다고 하자. $MN$이 순수한 항이 아니면 결론은 $Q$에 들고, 순수한 항이면 $M$과 $N$도 그러하므로 (1)의 (iv)에 의해 결론이 $Q$에 든다. (2)에 의해, $\Gamma \vdash_{\mathcal{T}} M : A$이고 $M$이 순수한 항이면 $\Gamma \vdash_{\mathcal{T}_0} M : A$이다.

**(4)** $\operatorname{FV}(M)$의 모든 원소가 $\operatorname{len}(\Gamma)$보다 작은 판단 $(\Gamma, M, A)$ 전체의 집합을 $Q$라 하고 (2)를 쓴다. $\operatorname{FV}(v_n) = \{n\}$이고 $n < \operatorname{len}(\Gamma)$이므로, 또 $\operatorname{FV}(\mathsf{c}_n) = \emptyset$이므로 $B_{\mathcal{T}} \subseteq Q$이다. $(A \cdot \Gamma, M, B) \in Q$이고 $n \in \operatorname{FV}(\lambda M)$이면 $n + 1 \in \operatorname{FV}(M)$이므로 $n + 1 < \operatorname{len}(\Gamma) + 1$이고 $n < \operatorname{len}(\Gamma)$이다. $\operatorname{FV}(MN) = \operatorname{FV}(M) \cup \operatorname{FV}(N)$이므로 적용의 규칙에서도 결론이 $Q$에 든다. $\Gamma = \varepsilon$이면 $0$보다 작은 수가 없으므로 $\operatorname{FV}(M) = \emptyset$이다.

**(5)** 모든 줄에서 (1)을 쓴다. $\mathsf{I} = \lambda v_0$에 대해서는 $A \cdot \Gamma \vdash v_0 : A$에 (iii)을 쓴다. $\mathsf{K} = \lambda\lambda v_1$에 대해서는 $\Delta = B \cdot (A \cdot \Gamma)$에서 $\Delta_1 = A$이므로 $\Delta \vdash v_1 : A$이고, (iii)을 두 번 쓴다.

$\mathsf{S} = \lambda\lambda\lambda(v_2v_0(v_1v_0))$에 대해서는
$$
\begin{aligned}
\Delta = A \cdot \bigl((A \to B) \cdot {} &((A \to B \to C) \\
&\cdot \Gamma)\bigr)
\end{aligned}
$$
로 둔다. $\Delta_0 = A$, $\Delta_1 = A \to B$, $\Delta_2 = A \to B \to C$이다. (iv)에 의해 $\Delta \vdash v_2v_0 : B \to C$이고 $\Delta \vdash v_1v_0 : B$이므로 $\Delta \vdash v_2v_0(v_1v_0) : C$이다. (iii)을 세 번 쓰면 맥락에서 $A$, $A \to B$, $A \to B \to C$가 차례로 빠지면서 화살표의 왼쪽에 붙는다.
:::

## 예시와 반례

:::example[유형을 구해 보기]
$\lambda\lambda(v_0v_1)$, 곧 인수 $x$와 $y$를 받아 $yx$를 내는 항을 봅시다. 안쪽 맥락을 $\Delta = (A \to B) \cdot (A \cdot \varepsilon)$으로 두면 $\Delta_0 = A \to B$, $\Delta_1 = A$이므로 $\Delta \vdash v_0v_1 : B$입니다. (iii)을 두 번 쓰면 $\varepsilon \vdash \lambda\lambda(v_0v_1) : A \to (A \to B) \to B$입니다.
:::

:::example[유형은 하나가 아니다]
(5)에 의해 $\varepsilon \vdash \mathsf{I} : p_1 \to p_1$이고 $\varepsilon \vdash \mathsf{I} : (p_1 \to p_1) \to (p_1 \to p_1)$입니다. 두 판단을 (iv)로 이으면 $\varepsilon \vdash \mathsf{I}\mathsf{I} : p_1 \to p_1$입니다. 같은 항 $\mathsf{I}$가 한 항 안에서 서로 다른 두 유형으로 쓰였습니다. 항에 유형을 적지 않기로 했기 때문에 생기는 일입니다.
:::

:::example[상수에 유형을 여럿 허락하기]
$\mathcal{T}(0) = \{p_1 \to p_2,\ p_1\}$이고 나머지 $n$에서 $\mathcal{T}(n) = \emptyset$이라 합시다. (ii)를 두 번 쓰고 (iv)를 쓰면 $\varepsilon \vdash_{\mathcal{T}} \mathsf{c}_0\mathsf{c}_0 : p_2$입니다. 두 자리의 $\mathsf{c}_0$에 서로 다른 유형을 썼습니다.
:::

:::counterexample[닫힌 항이라고 유형을 갖는 것은 아니다]
모든 $n$에서 $\mathcal{T}(n) = \emptyset$이면 닫힌 항 $\mathsf{c}_0$은 유형을 갖지 않습니다. (3)의 둘째 문장에 의해 그때 유형을 갖는 항은 순수한 항이기 때문입니다. (4)는 빈 맥락에서 유형을 갖는 항이 닫혀 있다고만 말합니다.
:::

## 확인 질문

:::check[$\Gamma = \langle p_1, p_1 \to p_2 \rangle$에서 $v_1v_0$과 $v_0v_1$ 가운데 규칙으로 유형을 줄 수 있는 것은 무엇인가?]
$\Gamma_0 = p_1$이고 $\Gamma_1 = p_1 \to p_2$이므로 (iv)에 의해 $\Gamma \vdash v_1v_0 : p_2$입니다. $v_0v_1$은 왼쪽의 $v_0$이 화살표 유형이어야 하는데 변수의 규칙이 $v_0$에 주는 유형은 $p_1$ 하나이므로 줄 수 없습니다. 맥락의 번호가 $0$에서 시작한다는 데 주의합니다.
:::

:::check[빈 맥락에서 $\lambda\lambda v_0$의 유형을 하나 구해 보라.]
$\Delta = B \cdot (A \cdot \varepsilon)$에서 $\Delta_0 = B$이므로 $\Delta \vdash v_0 : B$이고, (iii)을 두 번 쓰면 $\varepsilon \vdash \lambda\lambda v_0 : A \to B \to B$입니다. $\mathsf{K}$의 유형 $A \to B \to A$와 견주어 보면 어느 인수를 돌려주는지가 유형에 드러납니다.
:::
