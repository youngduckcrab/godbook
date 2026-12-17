---
title: 기호열의 괴델 수
title_en: Gödel Numbering of Strings
aliases: [괴델 수, 괴델 번호 매기기, 기호의 부호, 문법의 산술화, 잘라 내기, 나누기 관계, Gödel number, Gödel numbering, symbol code, arithmetization of syntax]
kind: definition
field: logic-foundations
msc: ["03F40", "03D20"]
level: undergrad
summary: 음이 아닌 두 성분을 가진 기호 (a, b) 에 기호의 부호 sc(a, b) = 2^a(2b + 1) 을 주고, 기호열 s 의 괴델 수 ⌜s⌝ 를 기호마다 부호를 씌운 열의 부호로 정한다. 괴델 수는 단사이고, 끝에 붙이기와 이어 붙이기, 길이와 성분이 부호의 연산으로 계산되며, 부분열의 괴델 수는 전체보다 크지 않다. 기호가 변수인지, 매개 상수인지, 함수 기호인지, 관계 기호인지와 그 자리수가 원시 재귀로 판정되고, 부호의 한 토막을 잘라 내는 함수, 기호가 나오는지의 관계, 부호를 조건을 만족하는 토막들로 나눌 수 있는지의 관계가 원시 재귀이다.
requires: [string-of-symbols, first-order-language, term-and-first-order-formula, structure-for-a-language, pairing-of-natural-numbers, pairing-on-nonnegative-integers, code-of-finite-sequence, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, injective-surjective-bijective, function, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Coding Symbols 절, 기호의 부호와 괴델 수의 정의, Proposition(Fn, Pred), 예, content/incompleteness/arithmetization-syntax/coding-symbols.tex:12–109"
    checked: original
    note: "출처는 기호마다 부호(symbol code)를 주고(31–55행) 기호열의 괴델 수를 기호의 부호를 늘어놓은 열의 부호로 정한다(68–71행). 이 항목의 괴델 수도 같은 꼴이고, 열의 부호는 소수 거듭제곱의 곱 대신 code-of-finite-sequence 의 짝짓기 부호이다. 출처의 기호표(37–45행)는 ⊥, ¬, ∨, ∧, →, ∀, ∃, = 에 ⟨0, 0⟩, …, ⟨0, 7⟩ 을 주어 ∨ 와 ∧ 의 둘째 성분이 이 사이트의 first-order-language 와 서로 바뀌어 있고, 괄호와 쉼표에도 부호 ⟨0, 8⟩, ⟨0, 9⟩, ⟨0, 10⟩ 을 준다. 이 사이트의 논리식은 앞에 붙이는 표기라 괄호와 쉼표가 기호가 아니다. 출처는 변수, 상수, 함수 기호, 술어 기호의 부호를 ⟨1, i⟩, ⟨2, i⟩, ⟨3, n, i⟩, ⟨4, n, i⟩ 로 두어 자리수를 부호의 성분으로 넣고, 이 항목은 기호 (a, b) 자체의 두 성분을 짝지어 sc(a, b) = pair(a, b) + 1 로 두며 자리수는 first-order-language 의 κ₁ 으로 읽는다((4)). 출처의 Proposition(57–66행)은 n자리 함수 기호와 술어 기호의 부호인지의 관계가 원시 재귀라고 진술하고 증명은 없다. 출처는 기호의 부호와 기호열의 괴델 수가 다른 것이라는 점을 변수 v₅ 로 설명하는데(73–81행), 이 항목의 sc(x_n) 과 ⌜⟨x_n⟩⌝ 의 구별, 곧 예시 '부호와 괴델 수의 구별' 이 같은 것이다. 출처의 예(83–109행)는 =(v₀, c₀) 의 괴델 수를 소수 거듭제곱으로 계산한다."
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Coding Terms 절, Var 와 Const, Proposition term-primrec 의 증명과 flatten 의 문제, content/incompleteness/arithmetization-syntax/coding-terms.tex:23–99"
    checked: original
    note: "출처는 '부호가 x 인 기호열이 변수 하나로 된 항인가'를 ∃i < x (x = ⟨⟨1, i⟩⟩) 로 쓴다(23–34행). 이 항목의 (4)는 기호열이 아니라 기호의 부호에 대한 관계이다. 출처의 항의 판정은 항의 괴델 수들을 붙이는 함수 flatten 을 쓰고(72–74행) 그것이 원시 재귀임을 문제로 남긴다(95–99행). 이 항목의 (7)의 나누기 관계는 그 반대 방향, 곧 주어진 부호를 조건을 만족하는 토막들로 나눌 수 있는지를 판정한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 기호의 부호 값, OL Frm 증명의 부호 크기 주장을 원문으로 확인"
updated: 2026-12-17
---

:::statement
기호열, $X^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$, "나온다"는 [[string-of-symbols|기호열]]의 것이다. 기호의 알파벳 $\Sigma = \mathbb{Z} \times \mathbb{Z}$, 논리 기호, 변수 $x_n$, 매개 상수 $\mathfrak{a}_n$, 함수 기호, 관계 기호, $\mathrm{Fn}$, $\mathrm{Rel}$, 자리수 $\operatorname{ar}$, 어휘와 그 항 기호는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$는 [[structure-for-a-language|L-구조]]의 (4)의 것이다. $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, $\operatorname{code}$, $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{rep}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. $k$자리 함수·관계, $\vec{x}$, 원시 재귀 함수·관계, $\operatorname{Rec}$, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$, 유계 한정, 경우 나누기는 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 아래에서 $a, b, c, i, \ell, m \in \mathbb{Z}_{\ge 0}$이다.

**기호의 부호.** 두 성분이 모두 $0$ 이상인 기호 전체의 집합을 $\Sigma_{\ge 0} = \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$으로 쓴다. 기호 $\sigma = (a, b) \in \Sigma_{\ge 0}$에 대하여
$$
\operatorname{sc}(\sigma) = \operatorname{pair}(a, b) + 1
$$
로 두고 $\sigma$의 **기호의 부호**(symbol code)라 한다.

**괴델 수.** $s \in (\Sigma_{\ge 0})^*$이고 $n = \operatorname{len}(s)$이면 합성 $\operatorname{sc} \circ s$는 $1 \le i \le n$에서의 값이 $\operatorname{sc}(s(i))$인 $\mathbb{Z}_{\ge 0}$ 위의 길이 $n$인 기호열이다. 이것의 부호
$$
\ulcorner s \urcorner = \operatorname{code}(\operatorname{sc} \circ s)
$$
를 $s$의 **괴델 수**(Gödel number)라 한다. $(\Sigma_{\ge 0})^*$의 부분집합 $Y$에 대하여, 길이 $1$인 기호열 $\langle \ulcorner s \urcorner \rangle$ ($s \in Y$) 전체인 $1$자리 관계를 $\ulcorner Y \urcorner$로 쓰고, $\ulcorner Y \urcorner(m)$을 $m \in \ulcorner Y \urcorner$로도 쓴다. 어휘 $M$에 대해서도 $\langle \operatorname{sc}(\sigma) \rangle$ ($\sigma \in M$) 전체인 $1$자리 관계를 $\operatorname{sc}[M]$으로 쓰고, $\operatorname{sc}[M](c)$를 $c \in \operatorname{sc}[M]$으로도 쓴다.

**기호의 종류.** 다음 네 $1$자리 관계와 $1$자리 함수를 둔다.
- $\operatorname{VarC}(c)$: $c \ge 1$, $\operatorname{left}(c \mathbin{\dot{-}} 1) = 2$, $\operatorname{right}(c \mathbin{\dot{-}} 1) \ge 1$.
- $\operatorname{PrmC}(c)$: $c \ge 1$, $\operatorname{left}(c \mathbin{\dot{-}} 1) = 3$, $\operatorname{right}(c \mathbin{\dot{-}} 1) \ge 1$.
- $\operatorname{FnC}(c)$: $c \ge 1$, $\operatorname{left}(c \mathbin{\dot{-}} 1) = 4$, $\operatorname{right}(c \mathbin{\dot{-}} 1) \ge 1$.
- $\operatorname{RelC}(c)$: $c \ge 1$, $\operatorname{left}(c \mathbin{\dot{-}} 1) = 5$, $\operatorname{right}(c \mathbin{\dot{-}} 1) \ge 1$, $\operatorname{left}(\operatorname{right}(c \mathbin{\dot{-}} 1) \mathbin{\dot{-}} 1) \ge 1$.
- $\operatorname{PrmC}(c)$이면 $\operatorname{arC}(c) = 0$이고, 아니면 $\operatorname{arC}(c) = \operatorname{left}(\operatorname{right}(c \mathbin{\dot{-}} 1) \mathbin{\dot{-}} 1)$이다.

**가장 큰 어휘.** $M_{\max} = \mathrm{Fn} \cup \mathrm{Rel} \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}$로 둔다. 이것은 어휘이고 모든 어휘를 포함한다.

**부호에 대한 연산.**
- **잘라 내기.** $\operatorname{cut}(m, i, 0) = 0$, $\operatorname{cut}(m, i, \ell + 1) = \operatorname{app}(\operatorname{cut}(m, i, \ell), (m)_{i + \ell + 1})$인 $3$자리 함수를 $\operatorname{cut}$으로 쓴다.
- **나옴.** $1 \le j \le \operatorname{lh}(m)$인 어떤 $j$에서 $(m)_j = c$인 $\langle c, m \rangle$ 전체인 $2$자리 관계를 $\operatorname{Occ}$로 쓴다.
- **나누기.** $k \ge 0$이고 $T$가 $(k+1)$자리 관계일 때, $\operatorname{Spl}_T(\vec{x}, r, \ell)$은 다음 조건을 모두 만족하는 $z \le \operatorname{rep}(r, \ell + 1)$이 있다는 뜻의 $(k+2)$자리 관계이다($\vec{x}$는 길이 $k$인 기호열).
  - $\operatorname{lh}(z) = \ell + 1$, $(z)_1 = 0$, $(z)_{\ell + 1} = \operatorname{lh}(r)$.
  - $j < \ell$인 모든 $j$에서 $(z)_{j+1} < (z)_{j+2}$이고, $d_j = (z)_{j+2} \mathbin{\dot{-}} (z)_{j+1}$로 두면 $T(\vec{x}, \operatorname{cut}(r, (z)_{j+1}, d_j))$이다.

다음이 성립한다. 아래에서 $s, t, u, v, w \in (\Sigma_{\ge 0})^*$이고 $\sigma \in \Sigma_{\ge 0}$이다.

1. (기호의 부호) $\sigma = (a, b)$이면 $\operatorname{sc}(\sigma) = 2^a(2b + 1)$이고, $\operatorname{sc}$는 $\Sigma_{\ge 0}$에서 $\mathbb{N}$으로의 전단사이다. 논리 기호, 변수, 매개 상수, 함수 기호, 관계 기호는 모두 $\Sigma_{\ge 0}$의 원소이고, 그래서 모든 어휘 $M$에서 $M$-항과 $M$-논리식은 $(\Sigma_{\ge 0})^*$의 원소이다. 값은 다음과 같다($n, m \in \mathbb{N}$).
   - (i) $\operatorname{sc}(\bot) = 1$, $\operatorname{sc}(\neg) = 3$, $\operatorname{sc}(\land) = 5$, $\operatorname{sc}(\lor) = 7$, $\operatorname{sc}(\to) = 9$, $\operatorname{sc}(\forall) = 11$, $\operatorname{sc}(\exists) = 13$, $\operatorname{sc}(\doteq) = 15$.
   - (ii) $\operatorname{sc}(x_n) = 4(2n + 1)$, $\operatorname{sc}(\mathfrak{a}_n) = 8(2n + 1)$, $\operatorname{sc}((4, m)) = 16(2m + 1)$, $\operatorname{sc}((5, m)) = 32(2m + 1)$.
   - (iii) $\operatorname{sc}(\dot{0}) = 48$, $\operatorname{sc}(\dot{s}) = 80$, $\operatorname{sc}(\dot{+}) = 144$, $\operatorname{sc}(\dot{\times}) = 400$, $\operatorname{sc}(\dot{<}) = 288$.
2. (괴델 수와 부호의 연산)
   - (i) $\ulcorner s \urcorner = \ulcorner t \urcorner$이면 $s = t$이다. $\ulcorner s \urcorner = 0$인 것은 정확히 $s = \varepsilon$일 때이다.
   - (ii) $\ulcorner s \frown \langle \sigma \rangle \urcorner = \operatorname{app}(\ulcorner s \urcorner, \operatorname{sc}(\sigma))$이고 $\ulcorner s \frown t \urcorner = \operatorname{conc}(\ulcorner s \urcorner, \ulcorner t \urcorner)$이다. 특히 $\ulcorner \langle \sigma \rangle \urcorner = \operatorname{app}(0, \operatorname{sc}(\sigma)) = 2\operatorname{sc}(\sigma) + 1$이다.
   - (iii) $\operatorname{lh}(\ulcorner s \urcorner) = \operatorname{len}(s)$이고, $1 \le i \le \operatorname{len}(s)$이면 $(\ulcorner s \urcorner)_i = \operatorname{sc}(s(i))$이다.
   - (iv) $m$이 어떤 $s \in (\Sigma_{\ge 0})^*$의 괴델 수인 것은 정확히 $1 \le i \le \operatorname{lh}(m)$인 모든 $i$에서 $(m)_i \ge 1$일 때이다.
3. (크기) $\operatorname{len}(s) \le \ulcorner s \urcorner$이고, $1 \le i \le \operatorname{len}(s)$이면 $\operatorname{sc}(s(i)) < \ulcorner s \urcorner$이다. $\ulcorner v \urcorner \le \ulcorner u \frown v \frown w \urcorner$이고, $u \frown w \ne \varepsilon$이면 $\ulcorner v \urcorner < \ulcorner u \frown v \frown w \urcorner$이다.
4. (기호의 종류는 원시 재귀이다) $\operatorname{VarC}$, $\operatorname{PrmC}$, $\operatorname{FnC}$, $\operatorname{RelC}$는 원시 재귀인 $1$자리 관계이고 $\operatorname{arC}$는 $1$자리 원시 재귀 함수이다.
   - (i) $\operatorname{VarC}(c)$인 것은 정확히 $c$가 어떤 변수의 기호의 부호일 때이다. $\operatorname{PrmC}$, $\operatorname{FnC}$, $\operatorname{RelC}$도 각각 매개 상수, 함수 기호, 관계 기호에 대해 같다. 그래서 $c \in \operatorname{sc}[M_{\max}]$인 것은 정확히 $\operatorname{PrmC}(c)$, $\operatorname{FnC}(c)$, $\operatorname{RelC}(c)$ 가운데 하나가 참일 때이다.
   - (ii) $\sigma$가 함수 기호, 관계 기호, 매개 상수 가운데 하나이면 $\operatorname{arC}(\operatorname{sc}(\sigma)) = \operatorname{ar}(\sigma)$이다.
   - (iii) $\operatorname{sc}[L_A]$, $\operatorname{sc}[\emptyset]$, $\operatorname{sc}[M_{\max}]$은 원시 재귀 관계이다. 언어 $L$에서 $\operatorname{sc}[L]$이 원시 재귀이면 $\operatorname{sc}[L(\mathfrak{a})]$도 원시 재귀이다. 특히 $\operatorname{sc}[L_A(\mathfrak{a})]$는 원시 재귀이다.
5. (잘라 내기) $\operatorname{cut}$은 $3$자리 원시 재귀 함수이다. $\mathbb{Z}_{\ge 0}$ 위의 기호열 $p$, $q$, $r$에서 $\operatorname{len}(p) = i$, $\operatorname{len}(q) = \ell$이면
   $$
   \begin{aligned}
   &\operatorname{cut}(\operatorname{code}(p \frown q \frown r), i, \ell) \\
   &= \operatorname{code}(q)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{len}(u) = i$, $\operatorname{len}(v) = \ell$이면 $\operatorname{cut}(\ulcorner u \frown v \frown w \urcorner, i, \ell) = \ulcorner v \urcorner$이다.
6. (나옴) $\operatorname{Occ}$는 원시 재귀인 $2$자리 관계이다. $\mathbb{Z}_{\ge 0}$ 위의 기호열 $p$에서 $\operatorname{Occ}(c, \operatorname{code}(p))$인 것은 정확히 $c$가 $p$에 나올 때이다. 특히 $\operatorname{Occ}(\operatorname{sc}(\sigma), \ulcorner s \urcorner)$인 것은 정확히 $\sigma$가 $s$에 나올 때이다.
7. (나누기) $T$가 원시 재귀인 $(k+1)$자리 관계이면 $\operatorname{Spl}_T$는 원시 재귀인 $(k+2)$자리 관계이다. $\mathbb{Z}_{\ge 0}$ 위의 기호열 $p$에서 $\operatorname{Spl}_T(\vec{x}, \operatorname{code}(p), \ell)$인 것은 정확히 다음일 때이다.
   - $\ell = 0$이면 $p = \varepsilon$이다.
   - $\ell \ge 1$이면 $p = q_1 \frown \cdots \frown q_\ell$이고 $1 \le j \le \ell$인 모든 $j$에서 $q_j \ne \varepsilon$, $T(\vec{x}, \operatorname{code}(q_j))$인 $\mathbb{Z}_{\ge 0}$ 위의 기호열 $q_1, \dots, q_\ell$이 있다.
:::

:::english
Strings, the length, $\varepsilon$, $\langle \dots \rangle$ and concatenation are as in "string of symbols"; the alphabet $\Sigma = \mathbb{Z} \times \mathbb{Z}$, variables $x_n$, parameters $\mathfrak{a}_n$, function and relation symbols, $\mathrm{Fn}$, $\mathrm{Rel}$, $\operatorname{ar}$ and vocabularies are as in "first-order language"; $L_A$ is as in "structure for a language"; $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$, $\operatorname{code}$, $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{rep}$, $\operatorname{lh}$ and $(m)_i$ are as in "pairing on the nonnegative integers" and "code of a finite sequence".

Put $\Sigma_{\ge 0} = \mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$. The **symbol code** of $\sigma = (a, b) \in \Sigma_{\ge 0}$ is $\operatorname{sc}(\sigma) = \operatorname{pair}(a, b) + 1$, and the **Gödel number** of $s \in (\Sigma_{\ge 0})^*$ is $\ulcorner s \urcorner = \operatorname{code}(\operatorname{sc} \circ s)$. For a set $Y$ of such strings, $\ulcorner Y \urcorner$ is the $1$-place relation $\{\langle \ulcorner s \urcorner \rangle : s \in Y\}$, and $\operatorname{sc}[M] = \{\langle \operatorname{sc}(\sigma) \rangle : \sigma \in M\}$ for a vocabulary $M$. The relations $\operatorname{VarC}$, $\operatorname{PrmC}$, $\operatorname{FnC}$, $\operatorname{RelC}$ and the function $\operatorname{arC}$ read the kind and the arity of a symbol off its code, and $M_{\max} = \mathrm{Fn} \cup \mathrm{Rel} \cup \{\mathfrak{a}_n\}$. The function $\operatorname{cut}(m, i, \ell)$ (with $\operatorname{cut}(m, i, 0) = 0$ and $\operatorname{cut}(m, i, \ell + 1) = \operatorname{app}(\operatorname{cut}(m, i, \ell), (m)_{i + \ell + 1})$) cuts out a segment, $\operatorname{Occ}(c, m)$ says that $c$ is a component of $m$, and $\operatorname{Spl}_T(\vec{x}, r, \ell)$ says that some $z \le \operatorname{rep}(r, \ell + 1)$ lists cut points $0 = (z)_1 < \dots < (z)_{\ell + 1} = \operatorname{lh}(r)$ such that each segment satisfies $T(\vec{x}, \cdot)$. Then:

1. $\operatorname{sc}(a, b) = 2^a(2b + 1)$, $\operatorname{sc}$ is a bijection $\Sigma_{\ge 0} \to \mathbb{N}$, all first-order symbols lie in $\Sigma_{\ge 0}$, and the codes of the logical symbols are $1, 3, \dots, 15$; $\operatorname{sc}(x_n) = 4(2n+1)$, $\operatorname{sc}(\mathfrak{a}_n) = 8(2n+1)$, $\operatorname{sc}((4, m)) = 16(2m+1)$, $\operatorname{sc}((5, m)) = 32(2m+1)$; the symbols of $L_A$ have codes $48, 80, 144, 400, 288$.
2. Gödel numbering is injective, $\ulcorner s \urcorner = 0$ iff $s = \varepsilon$, appending and concatenating correspond to $\operatorname{app}$ and $\operatorname{conc}$, $\operatorname{lh}(\ulcorner s \urcorner) = \operatorname{len}(s)$, $(\ulcorner s \urcorner)_i = \operatorname{sc}(s(i))$, and $m$ is a Gödel number iff all its components are at least $1$.
3. $\operatorname{len}(s)$ and every $\operatorname{sc}(s(i))$ are at most (the latter less than) $\ulcorner s \urcorner$; $\ulcorner v \urcorner \le \ulcorner u v w \urcorner$, strictly if $u w \ne \varepsilon$.
4. The four kind relations are primitive recursive and mean what they say; $\operatorname{arC}(\operatorname{sc}(\sigma)) = \operatorname{ar}(\sigma)$; $\operatorname{sc}[L_A]$, $\operatorname{sc}[\emptyset]$, $\operatorname{sc}[M_{\max}]$ are primitive recursive, and so is $\operatorname{sc}[L(\mathfrak{a})]$ whenever $\operatorname{sc}[L]$ is.
5. $\operatorname{cut}$ is primitive recursive and $\operatorname{cut}(\operatorname{code}(pqr), \operatorname{len}(p), \operatorname{len}(q)) = \operatorname{code}(q)$.
6. $\operatorname{Occ}$ is primitive recursive, and $\operatorname{Occ}(c, \operatorname{code}(p))$ iff $c$ occurs in $p$.
7. If $T$ is primitive recursive, so is $\operatorname{Spl}_T$, and $\operatorname{Spl}_T(\vec{x}, \operatorname{code}(p), \ell)$ holds iff $p$ is the concatenation of $\ell$ nonempty strings $q_j$ with $T(\vec{x}, \operatorname{code}(q_j))$ (for $\ell = 0$: iff $p = \varepsilon$).
:::

:::idea
수를 다루는 원시 재귀 함수로 기호열을 다루려면 기호열을 수로 바꿔야 합니다. 기호 하나하나를 먼저 양의 정수로 바꾸고, 그렇게 얻은 정수의 열을 앞 단원의 부호로 수 하나로 바꿉니다. 이 사이트의 기호는 모두 정수의 순서쌍 $(a, b)$이고 1차 논리의 기호는 두 성분이 $0$ 이상이므로, 짝 하나 $\operatorname{pair}(a, b)$에 $1$을 더하면 기호마다 다른 양의 정수가 됩니다. 기호의 종류가 첫째 성분이므로 종류의 판정은 $\operatorname{left}$ 한 번이고, 자리수는 둘째 성분의 $\kappa_1$에서 $1$을 뺀 것이므로 $\operatorname{left}$를 한 번 더 쓰면 됩니다. 기호열을 다룰 때 자주 하는 일은 한 토막을 잘라 보는 것과 "이 부분이 항 몇 개로 나뉘는가"를 묻는 것인데, 나누는 자리의 목록도 수 하나로 부호화되고 그 부호가 $\operatorname{rep}$으로 눌리므로 유계 한정으로 찾을 수 있습니다.
:::

:::hint
(2), (3)은 $\operatorname{sc} \circ (u \frown v) = (\operatorname{sc} \circ u) \frown (\operatorname{sc} \circ v)$를 확인한 뒤 유한열의 부호의 (1)–(3)에 넣으면 된다. (5)는 $\ell$에 대한 귀납법이다. (7)의 $\Leftarrow$는 나누는 자리를 $0$, $\operatorname{len}(q_1)$, $\operatorname{len}(q_1) + \operatorname{len}(q_2)$, …로 잡은 열의 부호가 $\operatorname{rep}(r, \ell + 1)$ 이하라는 것을 유한열의 부호의 (2)(iv)로 보이면 된다.
:::

:::proof
아래에서 유한열의 부호를 "부호"로 줄여 쓰고 그 번호를 그대로 쓴다.

**(1)** $\sigma = (a, b)$이면 짝의 (1)에 의해 $\operatorname{sc}(\sigma) = 2^a(2b + 1) - 1 + 1 = 2^a(2b + 1)$이다. 짝의 (2)에 의해 $(a, b)$에서의 값이 $\operatorname{pair}(a, b)$인 함수는 $\Sigma_{\ge 0}$에서 $\mathbb{Z}_{\ge 0}$으로의 전단사이고, $1$을 더하는 것은 $\mathbb{Z}_{\ge 0}$에서 $\mathbb{N}$으로의 전단사이므로 그 합성 $\operatorname{sc}$도 전단사이다. 1차 언어의 정의에서 논리 기호는 $(0, 0), \dots, (0, 7)$이고, 변수 $x_n = (2, n)$, 매개 상수 $\mathfrak{a}_n = (3, n)$, 함수 기호 $(4, m)$, 관계 기호 $(5, m)$은 $n, m \in \mathbb{N}$이므로 모두 $\Sigma_{\ge 0}$의 원소이다. [[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 $M$-항과 $M$-논리식에 나오는 기호는 논리 기호, 변수, $M$의 원소 가운데 하나이고 $M \subseteq M_{\max}$의 원소는 함수 기호, 관계 기호, 매개 상수이므로, $M$-항과 $M$-논리식은 $(\Sigma_{\ge 0})^*$의 원소이다.

값: $\operatorname{sc}((0, b)) = 2b + 1$에 $b = 0, \dots, 7$을 넣으면 (i)이다. $\operatorname{sc}((2, n)) = 4(2n + 1)$, $\operatorname{sc}((3, n)) = 8(2n + 1)$, $\operatorname{sc}((4, m)) = 16(2m + 1)$, $\operatorname{sc}((5, m)) = 32(2m + 1)$이 (ii)이다. L-구조의 (4)와 1차 언어의 정의에 의해 $\dot{0} = f^0_1 = (4, \pi(1, 1)) = (4, 1)$, $\dot{s} = f^1_1 = (4, \pi(2, 1)) = (4, 2)$, $\dot{+} = f^2_1 = (4, \pi(3, 1)) = (4, 4)$, $\dot{\times} = f^2_2 = (4, \pi(3, 2)) = (4, 12)$, $\dot{<} = R^2_1 = (5, \pi(3, 1)) = (5, 4)$이므로 (ii)에서 차례로 $16 \cdot 3 = 48$, $16 \cdot 5 = 80$, $16 \cdot 9 = 144$, $16 \cdot 25 = 400$, $32 \cdot 9 = 288$이다.

**(2)** 먼저 $s, t \in (\Sigma_{\ge 0})^*$에서 $\operatorname{sc} \circ (s \frown t) = (\operatorname{sc} \circ s) \frown (\operatorname{sc} \circ t)$이다. 두 기호열의 길이는 $\operatorname{len}(s) + \operatorname{len}(t)$로 같고(기호열의 (3)(i)), $i \le \operatorname{len}(s)$에서 두 값이 모두 $\operatorname{sc}(s(i))$, $\operatorname{len}(s) < i$에서 모두 $\operatorname{sc}(t(i - \operatorname{len}(s)))$이므로 기호열의 (1)에 의해 같다. 또 $\operatorname{sc} \circ \langle \sigma \rangle = \langle \operatorname{sc}(\sigma) \rangle$이다.

(i) $\ulcorner s \urcorner = \ulcorner t \urcorner$이면 부호의 (1)(code 는 단사)에 의해 $\operatorname{sc} \circ s = \operatorname{sc} \circ t$이다. 그러면 길이가 같고 모든 $i$에서 $\operatorname{sc}(s(i)) = \operatorname{sc}(t(i))$이며, $\operatorname{sc}$가 단사((1))이므로 $s(i) = t(i)$이다. 기호열의 (1)에 의해 $s = t$이다. 부호의 (1)에 의해 $\operatorname{code}(\operatorname{sc} \circ s) = 0$인 것은 정확히 $\operatorname{sc} \circ s = \varepsilon$, 곧 $\operatorname{len}(s) = 0$, 곧 $s = \varepsilon$일 때이다.

(ii) 위의 등식과 부호의 정의에 의해 $\ulcorner s \frown \langle \sigma \rangle \urcorner = \operatorname{code}((\operatorname{sc} \circ s) \frown \langle \operatorname{sc}(\sigma) \rangle) = \operatorname{app}(\ulcorner s \urcorner, \operatorname{sc}(\sigma))$이고, 부호의 (3)(iv)에 의해 $\ulcorner s \frown t \urcorner = \operatorname{code}((\operatorname{sc} \circ s) \frown (\operatorname{sc} \circ t)) = \operatorname{conc}(\ulcorner s \urcorner, \ulcorner t \urcorner)$이다. $s = \varepsilon$으로 두면 $\ulcorner \langle \sigma \rangle \urcorner = \operatorname{app}(0, \operatorname{sc}(\sigma)) = \operatorname{pair}(0, \operatorname{sc}(\sigma)) + 1 = 2\operatorname{sc}(\sigma) + 1$이다.

(iii) 부호의 (3)(ii), (iii)을 $\operatorname{sc} \circ s$에 쓴다.

(iv) $m = \ulcorner s \urcorner$이면 (iii)과 (1)에 의해 성분은 $\operatorname{sc}(s(i)) \ge 1$이다. 거꾸로 $1 \le i \le \operatorname{lh}(m)$인 모든 $i$에서 $(m)_i \ge 1$이라 하자. 부호의 (1)에 의해 $m = \operatorname{code}(p)$인 $\mathbb{Z}_{\ge 0}$ 위의 기호열 $p$가 있고, 부호의 (3)에 의해 $\operatorname{len}(p) = \operatorname{lh}(m)$, $p(i) = (m)_i \ge 1$이다. $\operatorname{sc}$가 $\mathbb{N}$으로의 전단사이므로 $1 \le i \le \operatorname{len}(p)$에서 $s(i) = \operatorname{sc}^{-1}(p(i))$인 기호열 $s \in (\Sigma_{\ge 0})^*$를 두면 $\operatorname{sc} \circ s = p$이고 $\ulcorner s \urcorner = m$이다.

**(3)** 부호의 (2)(i)을 $\operatorname{sc} \circ s$에 쓰면 $\operatorname{len}(s) \le \ulcorner s \urcorner$이고 $\operatorname{sc}(s(i)) < \ulcorner s \urcorner$이다. (2)의 첫 등식에 의해 $\operatorname{sc} \circ (u \frown v \frown w) = (\operatorname{sc} \circ u) \frown (\operatorname{sc} \circ v) \frown (\operatorname{sc} \circ w)$이고, $u \frown w \ne \varepsilon$이면 $(\operatorname{sc} \circ u) \frown (\operatorname{sc} \circ w) \ne \varepsilon$이다(길이가 같다). 부호의 (2)(ii)에 의해 나머지 두 부등식이 나온다.

**(4)** 원시 재귀 관계의 (1)–(3)과 짝의 (4), 잘린 뺄셈이 원시 재귀라는 것에 의해 네 관계는 원시 재귀이다(조건마다 원시 재귀 함수의 값을 상수와 비교하는 관계이고, 그 교집합이다). $\operatorname{arC}$는 원시 재귀 관계의 (5)(경우 나누기)를 $R_1 = \operatorname{PrmC}$, $g_1 = \operatorname{Const}^1_0$, $g_0(c) = \operatorname{left}(\operatorname{right}(c \mathbin{\dot{-}} 1) \mathbin{\dot{-}} 1)$에 쓴 것이므로 원시 재귀이다.

(i) $c \ge 1$이면 (1)에 의해 $c = \operatorname{sc}(\sigma)$인 $\sigma = (a, b) \in \Sigma_{\ge 0}$이 정확히 하나 있고, $c - 1 = \operatorname{pair}(a, b)$이므로 짝의 (2)에 의해 $a = \operatorname{left}(c \mathbin{\dot{-}} 1)$, $b = \operatorname{right}(c \mathbin{\dot{-}} 1)$이다. $\operatorname{VarC}(c)$는 $c \ge 1$, $a = 2$, $b \ge 1$, 곧 $\sigma = (2, b) = x_b$ ($b \in \mathbb{N}$)라는 것이다. 거꾸로 $c = \operatorname{sc}(x_n)$이면 $c \ge 1$이고 이 $\sigma$가 $(2, n)$이므로 $\operatorname{VarC}(c)$이다. $\operatorname{PrmC}$, $\operatorname{FnC}$도 첫째 성분 $3$, $4$로 같다. 관계 기호는 $(5, b)$이면서 $\kappa_1(b) \ge 2$인 것이다. $b \ge 1$이면 짝의 (2)에 의해 $\operatorname{pair}(\operatorname{left}(b - 1), \operatorname{right}(b - 1)) = b - 1$, 곧 $\pi(\operatorname{left}(b - 1) + 1, \operatorname{right}(b - 1) + 1) = b$이므로 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]에 의해
$$
\kappa_1(b) = \operatorname{left}(b - 1) + 1
$$
이다. 그래서 $\kappa_1(b) \ge 2$는 $\operatorname{left}(b \mathbin{\dot{-}} 1) \ge 1$이고, $\operatorname{RelC}(c)$는 정확히 $\sigma$가 관계 기호라는 것이다. 마지막 문장은 $M_{\max}$의 원소가 정확히 매개 상수, 함수 기호, 관계 기호라는 것과 $\operatorname{sc}$가 단사라는 것에서 나온다.

(ii) $\sigma = (4, b)$나 $(5, b)$이면 $\operatorname{PrmC}(\operatorname{sc}(\sigma))$는 거짓이므로(첫째 성분이 $3$이 아니다) $\operatorname{arC}(\operatorname{sc}(\sigma)) = \operatorname{left}(b - 1) = \kappa_1(b) - 1 = \operatorname{ar}(\sigma)$이다. 매개 상수이면 둘 다 $0$이다.

(iii) L-구조의 (4)에 의해 $L_A$는 원소 다섯의 집합이므로 $c \in \operatorname{sc}[L_A]$는 $c = 48 \lor c = 80 \lor c = 144 \lor c = 400 \lor c = 288$이고 원시 재귀 관계의 (1)–(3)에 의해 원시 재귀이다. $\operatorname{sc}[\emptyset]$은 공집합이고 특성함수가 $\operatorname{Const}^1_0$이다. (i)에 의해 $\operatorname{sc}[M_{\max}] = \operatorname{PrmC} \cup \operatorname{FnC} \cup \operatorname{RelC}$이다. $L(\mathfrak{a}) = L \cup \{\mathfrak{a}_n : n \in \mathbb{N}\}$이므로 $\operatorname{sc}[L(\mathfrak{a})] = \operatorname{sc}[L] \cup \operatorname{PrmC}$이다.

**(5)** $\operatorname{cut}$은 $g(m, i, \ell, t) = \operatorname{app}(t, (m)_{i + \ell + 1})$로 둔 $\operatorname{Rec}(\operatorname{Const}^2_0, g)$이고, $g$는 부호의 (4)와 덧셈에 의해 원시 재귀이므로 $\operatorname{cut}$도 원시 재귀이다. 등식은 $\ell$에 대한 귀납법으로 보인다. $m = \operatorname{code}(p \frown q \frown r)$이고 $\operatorname{len}(p) = i$라 하자. $\ell = 0$이면 $q = \varepsilon$이고 양변이 $0$이다. $q = q' \frown \langle e \rangle$, $\operatorname{len}(q') = \ell$이라 하면 귀납 가정을 $p$, $q'$, $\langle e \rangle \frown r$에 써서 $\operatorname{cut}(m, i, \ell) = \operatorname{code}(q')$이다. 부호의 (3)(iii)에 의해 $(m)_{i + \ell + 1}$은 $p \frown q \frown r$의 $(i + \ell + 1)$번째 기호 $e$이므로 $\operatorname{cut}(m, i, \ell + 1) = \operatorname{app}(\operatorname{code}(q'), e) = \operatorname{code}(q)$이다. 괴델 수에 대한 문장은 이것을 $p = \operatorname{sc} \circ u$, $q = \operatorname{sc} \circ v$, $r = \operatorname{sc} \circ w$에 쓴 것이다((2)의 첫 등식).

**(6)** $\operatorname{Occ}$는 부호의 (5)(ii)를 $S(c, m, j)$: $(m)_j = c$에 쓴 것이므로 원시 재귀이다. $m = \operatorname{code}(p)$이면 부호의 (3)에 의해 $\operatorname{lh}(m) = \operatorname{len}(p)$이고 $(m)_j = p(j)$이므로, $\operatorname{Occ}(c, m)$은 $p(j) = c$인 $j$가 있다는 것, 곧 $c$가 $p$에 나온다는 것이다. $p = \operatorname{sc} \circ s$이면 $\operatorname{sc}$가 단사이므로 $\operatorname{sc}(\sigma)$가 $\operatorname{sc} \circ s$에 나오는 것은 정확히 $\sigma$가 $s$에 나올 때이다.

**(7)** 원시 재귀성: $\operatorname{Spl}_T$의 정의의 조건은 $\vec{x}$, $r$, $\ell$, $z$, $j$의 원시 재귀 함수(부호의 (4), 이 항목의 (5)의 $\operatorname{cut}$, 덧셈, 잘린 뺄셈)를 원시 재귀 관계 $=$, $<$, $T$에 넣은 것들의 교집합이다(원시 재귀 관계의 (1)–(3)). "$j < \ell$인 모든 $j$"는 원시 재귀 관계의 (4)(i)이고, "$z \le \operatorname{rep}(r, \ell + 1)$인 $z$가 있다"는 $\langle \vec{x}, r, \ell \rangle$에서의 값이 $\operatorname{rep}(r, \ell + 1)$인 원시 재귀 함수를 상한으로 쓴 원시 재귀 관계의 (4)의 마지막 문장이다.

$r = \operatorname{code}(p)$, $n = \operatorname{len}(p) = \operatorname{lh}(r)$이라 하자.

($\Rightarrow$) $z$가 조건을 만족한다고 하자. $0 \le j \le \ell$에서 $e_j = (z)_{j+1}$로 두면 $e_0 = 0 < e_1 < \dots < e_\ell = n$이다. $\ell = 0$이면 $n = e_0 = 0$이므로 $p = \varepsilon$이다. $\ell \ge 1$이면 $1 \le j \le \ell$에서 $q_j$를 길이 $e_j - e_{j-1} \ge 1$이고 $i$번째 기호가 $p(e_{j-1} + i)$인 기호열로 둔다. $j$에 대한 귀납법으로 $p|_{e_j} = q_1 \frown \cdots \frown q_j$이다(두 쪽의 길이가 $e_j$이고 같은 자리의 기호가 같다). $j = \ell$이면 $p|_n = p$이므로 $p = q_1 \frown \cdots \frown q_\ell$이다. 또 $p = p|_{e_{j-1}} \frown q_j \frown p'$ 꼴이므로 (5)에 의해 $\operatorname{cut}(r, e_{j-1}, e_j - e_{j-1}) = \operatorname{code}(q_j)$이고, 조건에 의해 $T(\vec{x}, \operatorname{code}(q_j))$이다.

($\Leftarrow$) $\ell = 0$이고 $p = \varepsilon$이면 $r = 0$이고 $z = \operatorname{code}(\langle 0 \rangle) = \operatorname{rep}(0, 1)$이 조건을 만족한다. $\ell \ge 1$이고 $q_1, \dots, q_\ell$이 주어졌다고 하자. $e_0 = 0$, $e_j = \operatorname{len}(q_1) + \dots + \operatorname{len}(q_j)$로 두고 $z = \operatorname{code}(\langle e_0, \dots, e_\ell \rangle)$으로 둔다. $q_j \ne \varepsilon$이므로 $e_{j-1} < e_j$이고, $e_\ell = \operatorname{len}(p) = \operatorname{lh}(r)$이며, $\operatorname{lh}(z) = \ell + 1$, $(z)_1 = 0$이다. $p = (q_1 \frown \cdots \frown q_{j-1}) \frown q_j \frown (q_{j+1} \frown \cdots \frown q_\ell)$이고 앞부분의 길이가 $e_{j-1}$이므로 (5)에 의해 $\operatorname{cut}(r, e_{j-1}, e_j - e_{j-1}) = \operatorname{code}(q_j)$이고 $T$를 만족한다. 끝으로 $\langle e_0, \dots, e_\ell \rangle$은 길이가 $\ell + 1$이고 성분이 모두 $e_\ell = \operatorname{len}(p) \le r$(부호의 (2)(i)) 이하이므로, 부호의 (2)(iv)에 의해 $z \le \operatorname{rep}(r, \ell + 1)$이다.
:::

:::example[기호 몇 개와 짧은 기호열의 괴델 수]
(1)에 의해 $\operatorname{sc}(\bot) = 1$, $\operatorname{sc}(\neg) = 3$, $\operatorname{sc}(x_1) = 12$이다. 길이 $1$인 기호열은 (2)(ii)에 의해 $\ulcorner \langle \sigma \rangle \urcorner = 2\operatorname{sc}(\sigma) + 1$이므로
$$
\begin{gathered}
\ulcorner \langle \bot \rangle \urcorner = 3, \quad \ulcorner \langle \neg \rangle \urcorner = 7, \\
\ulcorner \langle x_1 \rangle \urcorner = 25, \quad \ulcorner \langle \dot{0} \rangle \urcorner = 97
\end{gathered}
$$
이다. 길이 $2$인 논리식 $\neg \bot = \langle \neg, \bot \rangle$의 괴델 수는
$$
\begin{aligned}
\ulcorner \neg \bot \urcorner &= \operatorname{app}(7, 1) = \operatorname{pair}(7, 1) + 1 \\
&= 2^7 \cdot 3 = 384
\end{aligned}
$$
이고, 닫힌 항 $\dot{s}\, \dot{0}$의 괴델 수는 $\operatorname{app}(\ulcorner \langle \dot{s} \rangle \urcorner, 48) = \operatorname{app}(161, 48) = 2^{161} \cdot 97$이다. 기호 하나를 끝에 붙일 때마다 앞 괴델 수가 $2$의 지수로 올라가므로, 괴델 수는 길이에 따라 매우 빨리 커진다. 예를 들어 $\ulcorner \langle \bot, \bot, \bot \rangle \urcorner = \operatorname{app}(24, 1) = 2^{24} \cdot 3$이고, $\ulcorner \neg \neg \bot \urcorner = \operatorname{app}(896, 1) = 2^{896} \cdot 3$은 $271$자리 수이다. 이 강의에서 괴델 수는 크기를 비교하고 원시 재귀 함수에 넣기 위한 것이고, 그 값을 실제로 적을 일은 없다.
:::

:::example[부호와 괴델 수의 구별]
$\operatorname{sc}(x_1) = 12$는 기호 $x_1$의 부호이고, $\ulcorner \langle x_1 \rangle \urcorner = 25$는 길이 $1$인 기호열 $\langle x_1 \rangle$, 곧 변수 하나로 된 항의 괴델 수이다. (2)(iii)에 의해 $(25)_1 = 12$이고 $\operatorname{lh}(25) = 1$이다. 거꾸로 $12$를 기호열의 부호로 읽으면 $12 = \operatorname{pair}(2, 1) + 1 = \operatorname{app}(2, 1)$, $2 = \operatorname{app}(1, 0)$, $1 = \operatorname{app}(0, 0)$이므로 $12 = \operatorname{code}(\langle 0, 0, 1 \rangle)$이다. 이 기호열에는 $0$이 성분으로 있으므로 (2)(iv)에 의해 $12$는 어떤 기호열의 괴델 수도 아니다.
:::

:::example[자리수 읽기]
$\dot{\times} = (4, 12)$이고 $\operatorname{sc}(\dot{\times}) = 400$이다. $400 - 1 = 399 = \operatorname{pair}(4, 12)$이므로 $\operatorname{left}(399) = 4$이고 $\operatorname{FnC}(400)$이다. $\operatorname{right}(399) = 12$이고 $12 - 1 = 11 = \operatorname{pair}(2, 1)$이므로 $\operatorname{arC}(400) = \operatorname{left}(11) = 2$이다. 실제로 $\dot{\times} = f^2_2$는 $2$자리 함수 기호이다. 매개 상수 $\mathfrak{a}_2 = (3, 2)$의 부호는 $8 \cdot 5 = 40$이고 $\operatorname{PrmC}(40)$이므로 $\operatorname{arC}(40) = 0$이다. 이 경우를 따로 두지 않으면 $\operatorname{left}(\operatorname{right}(39) - 1) = \operatorname{left}(1) = 1$이 나와 자리수와 맞지 않는다.
:::

:::counterexample[관계 기호의 조건에서 마지막 부등식을 빼면]
$\operatorname{RelC}$의 정의에서 $\operatorname{left}(\operatorname{right}(c \mathbin{\dot{-}} 1) \mathbin{\dot{-}} 1) \ge 1$을 빼면, $(5, 1)$의 부호 $32 \cdot 3 = 96$도 그 관계를 만족한다. 그런데 $\kappa_1(1) = 1$이므로 $(5, 1)$은 1차 언어의 정의에서 관계 기호가 아니다(자리수가 $0$인 관계 기호는 두지 않는다). 그래서 이 조건이 있어야 (4)(i)이 성립한다.
:::

:::check[(7)에서 $\ell = 1$이면 $\operatorname{Spl}_T(\vec{x}, r, 1)$은 무엇과 같은가?]
$r = \operatorname{code}(p)$이면 $\ell = 1$인 경우는 $p = q_1$, $q_1 \ne \varepsilon$, $T(\vec{x}, \operatorname{code}(q_1))$이다. 곧 $r \ne 0$이고 $T(\vec{x}, r)$이다.
:::

:::check[(5)에서 $i + \ell$이 $\operatorname{lh}(m)$보다 크면 $\operatorname{cut}(m, i, \ell)$은 어떤 수인가?]
정의는 그대로 계산되고, $\operatorname{lh}(m)$보다 큰 자리의 성분은 부호의 정의에 의해 $0$이므로 그 자리마다 $0$을 끝에 붙인다. 예를 들어 $\operatorname{cut}(0, 0, 1) = \operatorname{app}(0, 0) = 1 = \operatorname{code}(\langle 0 \rangle)$이다. (5)는 $i + \ell \le \operatorname{lh}(m)$일 때만 값을 말한다.
:::
