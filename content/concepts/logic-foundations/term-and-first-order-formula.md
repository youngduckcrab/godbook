---
title: 항과 1차 논리식
title_en: Terms and First-Order Formulas
aliases: [항, 닫힌 항, 1차 논리식, 원자 논리식, 양화, term, closed term, first-order formula, atomic formula, quantified formula]
kind: definition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 어휘의 항을 변수에서 출발해 함수 기호와 매개 상수를 앞에 붙이는 연산에 대해 닫힌 가장 작은 기호열의 집합으로, 1차 논리식을 ⊥, 관계 기호와 같음 기호로 만든 원자 논리식에서 출발해 연결사와 양화사를 앞에 붙이는 연산에 대해 닫힌 가장 작은 집합으로 정의한다(폴란드 표기). 항과 논리식에 대한 귀납 원리, 첫째 기호로 정해지는 꼴, 어휘를 바꿀 때의 관계와 닫힌 항을 증명하고 화면에 쓰는 보통 표기를 줄임말로 정한다.
requires: [first-order-language, propositional-formula, string-of-symbols, closure-under-operations, proposition]
sources:
  - ref: open-logic-project-text
    loc: "Terms and Formulas 절, Definition Terms 와 그 뒤의 설명, content/first-order-logic/syntax-and-semantics/terms-formulas.tex:17–39; Definition Formulas 와 그 뒤의 설명과 줄임, terms-formulas.tex:41–120; 두 자리 기호를 가운데 쓰는 관례와 Definition Syntactic identity, terms-formulas.tex:160–183; Lemma Principle of induction on terms 와 Principle of induction on formulas, terms-formulas.tex:189–235; Formation Sequences 절의 두 예, content/first-order-logic/syntax-and-semantics/formation-sequences.tex:33–38, 51–61"
    checked: original
    note: "출처는 open-logic-config.sty 의 기본 설정(prvNot, prvAnd, prvOr, prvIf, prvIff, prvTrue, prvFalse, prvAll, prvEx 가 켜지고 limitClause 가 켜진 판)으로 읽었다. 출처의 Definition Terms(17–30행)는 변수와 언어의 상수를 항으로 두고 n자리 함수 기호 f 와 항 t_1, …, t_n 에서 f(t_1, …, t_n) 을 항으로 두며 '그 밖에는 항이 아니다'를 마지막 조항으로 둔다. 29행이 변수가 없는 항을 닫힌 항이라 하는데, 이 항목의 닫힌 항과 같다. 32–39행은 상수를 0자리 함수 기호로 넣으면 둘째 조항이 필요 없고 n = 0 일 때 f(t_1, …, t_n) 을 f 로 읽으면 된다고 적는데, 이 항목은 그렇게 했다(매개 상수도 0자리 항 기호이다). Definition Formulas(41–80행)는 ⊥, ⊤, R(t_1, …, t_n), =(t_1, t_2) 를 원자 논리식으로 두고 ¬A, (A ∧ B), (A ∨ B), (A → B), (A ↔ B), ∀x A, ∃x A 를 만드는 규칙과 '그 밖에는 논리식이 아니다'를 둔다. 이 항목과 다른 점은 (가) ⊤ 와 ↔ 가 (7)의 줄임말이라는 것, (나) 괄호와 쉼표 없이 기호를 앞에 붙인 기호열을 항과 논리식으로 두고 출처의 표기를 화면 표기로 둔다는 것, (다) 항과 논리식을 한 언어가 아니라 어휘에 대해 정의해 매개 상수가 나오는 L(𝔞)-논리식도 함께 다룬다는 것이다. 82–100행의 설명은 원자 논리식에서 단계마다 규칙을 적용해 얻는 것만이 논리식이라고 적고, 이것은 이 항목에서 closure-under-operations 의 닫힘이 가장 작다는 것((1))으로 정확해진다. 102–108행은 =(t_1, t_2) 를 t_1 = t_2 로, ¬=(t_1, t_2) 를 t_1 ≠ t_2 로 줄이고 바깥 괄호를 생략한다고 적는데, (7)의 (iii), (iv)가 앞의 것과 바깥 괄호에 해당한다. 110–120행은 x 가 A 에 나오지 않아도 ∀x A 를 논리식으로 둔다고 적고, 이 항목도 그렇다. 160–168행의 두 자리 기호를 가운데 쓰는 관례와 t′ 표기는 (7)의 (v)와 같은 취지이다. 170–174행은 기호열의 같음을 ≡ 로 적는데, 이 항목은 항과 논리식이 기호열이므로 = 로 쓴다. 189–235행의 항과 논리식에 대한 귀납 원리 두 개는 이 항목의 (2)와 같은 내용이고, 출처는 항에 대한 귀납 원리의 증명을 연습문제로 둔다(207–209행). 예 '산술의 언어의 항과 논리식'의 항은 Formation Sequences 절의 예(formation-sequences.tex:51–61)의 항 f^1_0(f^2_0(c_0, v_0)) 처럼 한 자리와 두 자리 함수 기호, 상수, 변수로 만든 항이다. 반례 '자리수가 맞지 않는 기호열'과 '양화사 다음에 변수가 아닌 것'은 같은 절의 예(formation-sequences.tex:33–38)가 ')(v_0 → ∃' 을 기호열이지만 논리식이 아닌 것으로 드는 것과 같은 발상이다. 확인 질문 '$\\forall x_1\\, \\bot$ 은 논리식인가?'는 110–120행의 'x 가 A 에 나오지 않아도 ∀x A 는 논리식'과 같은 내용이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
기호의 알파벳 $\Sigma$, 논리 기호, 변수 $x_n$, 매개 상수 $\mathfrak{a}_n$, 함수 기호, 관계 기호, 자리수 $\operatorname{ar}$, 1차 언어 $L$과 $L(\mathfrak{a})$, 어휘와 그 항 기호는 [[first-order-language|1차 언어]]의 것이고, 두 자리 연결사 $\ast$($\land$, $\lor$, $\to$ 가운데 하나)는 [[propositional-formula|명제 논리식]]의 것이다. 기호열, $\Sigma^*$, 길이, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$와 그 줄임 표기, "나온다"는 [[string-of-symbols|기호열]]의 것이고, 연산의 족에 대한 닫힘 $\operatorname{Clo}_{R_o}$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. 아래에서 $M$은 어휘이다.

**기호열의 열을 이어 붙이기.** 집합 $\Sigma^*$ 위의 기호열, 곧 $(\Sigma^*)^*$의 원소는 기호열을 유한 개 늘어놓은 것이다. [[string-of-symbols|기호열]]의 (7)에 의해
$$
\begin{gathered}
\operatorname{cat}(\varepsilon) = \varepsilon, \\
\operatorname{cat}(s \frown \langle t \rangle) = \operatorname{cat}(s) \frown t
\end{gathered}
$$
($s \in (\Sigma^*)^*$, $t \in \Sigma^*$)인 함수 $\operatorname{cat} : (\Sigma^*)^* \to \Sigma^*$를 정한다. 아래 (1)에서 보듯 $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$이다.

**항.** $M$의 항 기호 $f$마다 $\operatorname{ar}(f)$자리 연산 $o_f(s) = \langle f \rangle \frown \operatorname{cat}(s)$($s \in (\Sigma^*)^*$, $\operatorname{len}(s) = \operatorname{ar}(f)$)를 두어, 이름표의 집합이 $M$의 항 기호 전체인 $\Sigma^*$ 위의 연산의 족을 정한다. 이것을 **$M$의 항 연산**이라 한다. 항 연산에 대한 닫힘
$$
\begin{aligned}
\mathrm{Trm}_M = \operatorname{Clo}_{R_o}(\{&\langle x_n \rangle : \\
&n \in \mathbb{N}\})
\end{aligned}
$$
의 원소를 **$M$-항**(term)이라 한다. $o_f(\langle t_1, \dots, t_k \rangle)$, 곧 기호열 $\langle f \rangle \frown t_1 \frown \cdots \frown t_k$를 $f t_1 \dots t_k$로 쓴다. $k = 0$이면 이것은 길이 $1$인 기호열 $\langle f \rangle$이다. 뜻이 분명할 때는 $\langle x_n \rangle$을 $x_n$으로, $\langle f \rangle$를 $f$로 쓴다. 변수가 하나도 나오지 않는 $M$-항을 **닫힌 $M$-항**(closed term)이라 하고 그 전체의 집합을 $\mathrm{CTrm}_M$으로 쓴다.

**원자 논리식.** 다음 셋 가운데 하나인 $\Sigma^*$의 원소를 **원자 $M$-논리식**(atomic formula)이라 하고 그 전체의 집합을 $\mathrm{At}_M$으로 쓴다.
- 길이 $1$인 기호열 $\langle \bot \rangle$.
- $M$의 $k$자리 관계 기호 $R$와 $M$-항 $t_1, \dots, t_k$로 만든 $R t_1 \dots t_k = \langle R \rangle \frown t_1 \frown \cdots \frown t_k$.
- $M$-항 $t_1$, $t_2$로 만든 ${\doteq}\, t_1 t_2 = \langle \doteq \rangle \frown t_1 \frown t_2$.

**1차 논리식.** 이름표의 집합
$$
\begin{aligned}
\Lambda = {}&\{\langle \neg \rangle, \langle \land \rangle, \langle \lor \rangle, \langle {\to} \rangle\} \\
&\cup \{\langle \forall, x_n \rangle, \langle \exists, x_n \rangle : n \in \mathbb{N}\}
\end{aligned}
$$
($\Sigma^*$의 부분집합)의 원소 $\ell$마다, $\ell$이 $\langle \land \rangle$, $\langle \lor \rangle$, $\langle \to \rangle$이면 $n_\ell = 2$, 나머지이면 $n_\ell = 1$로 두고 $o_\ell(s) = \ell \frown \operatorname{cat}(s)$로 정해 $\Sigma^*$ 위의 연산의 족을 정한다. 이 연산들에 대한 닫힘
$$
\mathrm{Frm}_M = \operatorname{Clo}_{R_o}(\mathrm{At}_M)
$$
의 원소를 **$M$-논리식**, 또는 **1차 논리식**(first-order formula)이라 한다. 곧 논리식 $A$, $B$와 변수 $x$에서
$$
\begin{gathered}
\neg A, \quad \land A B, \quad \lor A B, \quad {\to} A B, \\
\forall x A = \langle \forall, x \rangle \frown A, \\
\exists x A = \langle \exists, x \rangle \frown A
\end{gathered}
$$
가 논리식이다. $\forall x A$를 $A$의 **전칭 양화**, $\exists x A$를 **존재 양화**라 한다. 언어 $L$에 대한 $L$-항, $L$-논리식과 $L(\mathfrak{a})$-항, $L(\mathfrak{a})$-논리식이 주된 경우이다.

다음이 성립한다. 아래에서 $f$는 $M$의 항 기호, $R$은 $M$의 관계 기호, $x$는 변수이고 $k = \operatorname{ar}(f)$ 또는 $k = \operatorname{ar}(R)$이다.

1. (이어 붙이기) $s, s' \in (\Sigma^*)^*$이고 $t \in \Sigma^*$이면 $\operatorname{cat}(\langle t \rangle) = t$, $\operatorname{cat}(s \frown s') = \operatorname{cat}(s) \frown \operatorname{cat}(s')$이고 $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$이다. 기호 $a \in \Sigma$가 $\operatorname{cat}(s)$에 나오는 것은 정확히 어떤 $i$에서 $a$가 $s(i)$에 나올 때이다.
2. (만드는 규칙과 귀납) 변수 $x$에서 $\langle x \rangle$은 $M$-항이고, $t_1, \dots, t_k$가 $M$-항이면 $f t_1 \dots t_k$도 $M$-항이다. 특히 $M$의 $0$자리 항 기호 $c$에서 $\langle c \rangle$은 $M$-항이다. $\mathrm{Trm}_M$은 이 규칙에 대해 닫힌 $\Sigma^*$의 부분집합 가운데 가장 작다. 그래서 기호열에 관한 성질 $P$가 (a) 모든 $\langle x \rangle$에서 성립하고 (b) $M$-항 $t_1, \dots, t_k$에서 성립하면 $f t_1 \dots t_k$에서도 성립하면(모든 항 기호 $f$에서), 모든 $M$-항에서 성립한다(**항에 대한 귀납**). 마찬가지로 원자 $M$-논리식은 $M$-논리식이고, $A$, $B$가 $M$-논리식이면 $\neg A$, $(A \ast B)$, $\forall x A$, $\exists x A$도 $M$-논리식이며, $\mathrm{Frm}_M$은 원자 $M$-논리식을 모두 포함하고 이 연산들에 대해 닫힌 가장 작은 부분집합이다. 그래서 성질 $P$가 모든 원자 $M$-논리식에서 성립하고, $A$, $B$에서 성립하면 $\neg A$, $(A \ast B)$, $\forall x A$, $\exists x A$에서도 성립하면(모든 $\ast$와 모든 변수 $x$에서), 모든 $M$-논리식에서 성립한다(**논리식에 대한 귀납**).
3. (꼴과 나오는 기호) 모든 $M$-항 $t$는 $\operatorname{len}(t) \ge 1$이고, 첫째 기호 $t(1)$이 변수이면 $t = \langle t(1) \rangle$이며, 그렇지 않으면 $t(1)$은 $M$의 항 기호 $f$이고 어떤 $M$-항 $t_1, \dots, t_k$로 $t = f t_1 \dots t_k$이다. $M$-항에 나오는 기호는 변수이거나 $M$의 항 기호이다. 모든 $M$-논리식 $A$는 $\operatorname{len}(A) \ge 1$이고, 첫째 기호 $A(1)$에 따라 다음 가운데 하나이다.
   - $A(1) = \bot$이면 $A = \langle \bot \rangle$이다.
   - $A(1)$이 관계 기호이면 그것은 $M$의 관계 기호 $R$이고 어떤 $M$-항 $t_1, \dots, t_k$로 $A = R t_1 \dots t_k$이다.
   - $A(1) = {\doteq}$이면 어떤 $M$-항 $t_1$, $t_2$로 $A = {\doteq}\, t_1 t_2$이다.
   - $A(1) = \neg$이면 어떤 $M$-논리식 $B$로 $A = \neg B$이다.
   - $A(1) = \ast$이면 어떤 $M$-논리식 $B$, $C$로 $A = \ast B C$이다.
   - $A(1)$이 $\forall$이나 $\exists$이면 $A(2)$는 변수이고 어떤 $M$-논리식 $B$로 $A = \langle A(1), A(2) \rangle \frown B$이다.

   $A(1)$은 이 여섯 경우 가운데 정확히 하나에 든다. 원자 논리식은 처음 세 경우이고, 원자 논리식에는 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$가 나오지 않는다. $M$-논리식에 나오는 기호는 논리 기호이거나 변수이거나 $M$의 원소이고, 명제 변수는 나오지 않는다. 항의 첫째 기호는 논리 기호도 관계 기호도 아니므로 $M$-항은 $M$-논리식이 아니다.
4. (어휘를 넓히기) $M \subseteq M'$이면 $\mathrm{Trm}_M \subseteq \mathrm{Trm}_{M'}$, $\mathrm{At}_M \subseteq \mathrm{At}_{M'}$, $\mathrm{Frm}_M \subseteq \mathrm{Frm}_{M'}$이다. 또 $M'$-항이나 $M'$-논리식 $E$가 $M$-항이나 $M$-논리식인 것은 정확히 $E$에 나오는 함수 기호, 관계 기호, 매개 상수가 모두 $M$의 원소일 때이다. 특히 언어 $L$에서 $L$-논리식은 정확히 매개 상수가 나오지 않는 $L(\mathfrak{a})$-논리식이고, $L$-항도 같다.
5. (닫힌 항) $\mathrm{CTrm}_M$은 항 연산에 대한 공집합의 닫힘 $\operatorname{Clo}_{R_o}(\emptyset)$과 같다. 곧 $M$의 $0$자리 항 기호 $c$에서 $\langle c \rangle$은 닫힌 $M$-항이고, $t_1, \dots, t_k$가 닫힌 $M$-항이면 $f t_1 \dots t_k$도 닫힌 $M$-항이며, 이 규칙에 대해 닫힌 가장 작은 집합이 $\mathrm{CTrm}_M$이다. $M$-항 $f t_1 \dots t_k$가 닫힌 항인 것은 정확히 $t_1, \dots, t_k$가 모두 닫힌 항일 때이다. $M$에 $0$자리 항 기호가 없으면 $\mathrm{CTrm}_M = \emptyset$이다. 특히 상수 기호가 없는 언어 $L$에서 닫힌 $L$-항은 없고, 매개 상수 $\mathfrak{a}_n$에서 $\langle \mathfrak{a}_n \rangle$은 늘 닫힌 $L(\mathfrak{a})$-항이다.
6. (원자 논리식의 개수) $\langle \bot \rangle$은 모든 어휘의 원자 논리식이므로 $\mathrm{At}_M$과 $\mathrm{Frm}_M$은 공집합이 아니다. $\langle \bot \rangle$은 [[propositional-formula|명제 논리식]]이기도 하다. 명제 논리식이면서 $M$-논리식인 기호열은 정확히 명제 변수가 나오지 않는 명제 논리식이다.
7. (줄임말) 화면에서는 논리식을 다음과 같이 적는다.
   - (i) $\land A B$, $\lor A B$, ${\to} A B$를 $(A \land B)$, $(A \lor B)$, $(A \to B)$로 적고, 가장 바깥의 괄호는 생략할 수 있다.
   - (ii) $\top$은 $\neg \bot$의, $(A \leftrightarrow B)$는 $((A \to B) \land (B \to A))$의 줄임말이다.
   - (iii) ${\doteq}\, t_1 t_2$를 $t_1 \doteq t_2$로 적는다.
   - (iv) $f t_1 \dots t_k$를 $f(t_1, \dots, t_k)$로, $R t_1 \dots t_k$를 $R(t_1, \dots, t_k)$로 적는다($k \ge 1$).
   - (v) 이름을 붙인 두 자리 기호는 가운데 적어 $\dot{+}\, t_1 t_2$를 $(t_1 \mathbin{\dot{+}} t_2)$로, $\dot{<}\, t_1 t_2$를 $t_1 \mathrel{\dot{<}} t_2$로 적는다.

   이 괄호와 쉼표는 $\Sigma$의 기호가 아니고 적는 방법일 뿐이다.
8. (형식 기호와 뜻) 항과 논리식은 기호열이다. $\forall$, $\exists$, $\doteq$는 $\Sigma$의 원소이고, 이 항목은 이 기호들에 "모든", "어떤", "같다"라는 뜻을 주지 않는다. 논리식은 [[proposition|명제]]가 아니고, 두 항이나 두 논리식이 같다는 것은 기호열로서 같다는 것이다.
:::

:::english
Let $M$ be a vocabulary. Put $\operatorname{cat}(\varepsilon) = \varepsilon$, $\operatorname{cat}(s \frown \langle t \rangle) = \operatorname{cat}(s) \frown t$ on $(\Sigma^*)^*$. The **$M$-terms** form the closure $\mathrm{Trm}_M$ of the one-symbol strings $\langle x_n \rangle$ under the operations $o_f(s) = \langle f \rangle \frown \operatorname{cat}(s)$ for the term symbols $f$ of $M$ (function symbols and parameters, with $\operatorname{len}(s) = \operatorname{ar}(f)$); we write $f t_1 \dots t_k$. A term in which no variable occurs is **closed**; $\mathrm{CTrm}_M$ is the set of closed $M$-terms. The atomic $M$-formulas are $\langle \bot \rangle$, $R t_1 \dots t_k$ and ${\doteq} t_1 t_2$, and the **$M$-formulas** form the closure $\mathrm{Frm}_M$ of $\mathrm{At}_M$ under $\neg$, $\land$, $\lor$, $\to$ (prefixed) and $\forall x$, $\exists x$ (Polish notation). Then:

1. $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$ and $\operatorname{cat}(s \frown s') = \operatorname{cat}(s) \frown \operatorname{cat}(s')$; a symbol occurs in $\operatorname{cat}(s)$ iff it occurs in some $s(i)$.
2. Formation rules, minimality, and induction on terms and on formulas.
3. Every term and formula has length $\ge 1$, and its first symbol determines which of the forms (variable, $f t_1 \dots t_k$; $\bot$, $R t_1 \dots t_k$, ${\doteq} t_1 t_2$, $\neg B$, $\ast BC$, $\forall x B$, $\exists x B$) it has. Only logical symbols, variables and elements of $M$ occur; terms are not formulas.
4. $M \subseteq M'$ implies $\mathrm{Trm}_M \subseteq \mathrm{Trm}_{M'}$ and $\mathrm{Frm}_M \subseteq \mathrm{Frm}_{M'}$; an $M'$-term or $M'$-formula is an $M$-term or $M$-formula iff all function symbols, relation symbols and parameters occurring in it lie in $M$. In particular the $L$-formulas are the $L(\mathfrak{a})$-formulas without parameters.
5. $\mathrm{CTrm}_M$ is the closure of $\emptyset$ under the term operations; $f t_1 \dots t_k$ is closed iff every $t_i$ is; if $M$ has no $0$-place term symbol then $\mathrm{CTrm}_M = \emptyset$, while each $\langle \mathfrak{a}_n \rangle$ is a closed $L(\mathfrak{a})$-term.
6. $\langle \bot \rangle$ is an $M$-formula for every $M$; the strings that are both propositional formulas and $M$-formulas are exactly the propositional formulas in which no propositional variable occurs.
7. Display abbreviations: $(A \ast B)$, $\top$, $\leftrightarrow$, $t_1 \doteq t_2$, $f(t_1, \dots, t_k)$, $R(t_1, \dots, t_k)$, infix notation for named two-place symbols.
8. Terms and formulas are strings, not propositions; equality of terms or formulas is equality of strings.
:::

## 직관

항은 대상을 가리키는 이름입니다. 변수 $x$, 상수 기호 $c$에서 출발해 함수 기호를 붙여 $f(x, c)$, $g(f(x, c))$처럼 이름을 만듭니다. 논리식은 항들 사이의 관계를 말하는 원자 논리식 $R(t_1, t_2)$, $t_1 \doteq t_2$에서 출발해 연결사와 양화사로 묶은 것입니다. [[propositional-formula|명제 논리식]]과 같이, 이 둘을 모두 "출발점을 포함하고 연산에 대해 닫힌 가장 작은 기호열의 집합"으로 정의합니다.

기호열 안에서는 기호를 앞에 붙이는 폴란드 표기를 씁니다. 함수 기호 $f$는 자리수 $k$를 스스로 알고 있으므로, $f$ 다음에 항이 정확히 $k$개 온다는 것을 괄호와 쉼표 없이 알 수 있습니다. 화면에서는 익숙한 $f(t_1, t_2)$, $(A \land B)$, $\forall x\, A$로 적습니다.

닫힌 항은 변수가 나오지 않는 항입니다. 상수 기호와 매개 상수에서 출발해 함수 기호만 붙여 만든 항이 정확히 그것이고(5), 상수 기호가 없는 언어에는 닫힌 항이 없습니다. 매개 상수를 더한 $L(\mathfrak{a})$에는 언어가 무엇이든 닫힌 항 $\langle \mathfrak{a}_1 \rangle, \langle \mathfrak{a}_2 \rangle, \dots$가 있습니다.

(3)은 첫째 기호만 보면 항이나 논리식이 어떤 꼴인지 알 수 있다는 것입니다. 그 꼴의 성분($f t_1 \dots t_k$의 $t_1, \dots, t_k$)이 하나로 정해진다는 것은 (3)에 들어 있지 않고, 1차 논리식의 유일한 읽기에서 따로 증명합니다.

## 성질의 증명

:::proof
**(1)** [[string-of-symbols|기호열]]의 (3)(ii)에 의해 $\operatorname{cat}(\langle t \rangle) = \operatorname{cat}(\varepsilon \frown \langle t \rangle) = \varepsilon \frown t = t$이다. $\operatorname{cat}(s \frown s') = \operatorname{cat}(s) \frown \operatorname{cat}(s')$는 $s'$의 길이에 대한 귀납법(기호열의 (7))으로 보인다. $s' = \varepsilon$이면 양변이 $\operatorname{cat}(s)$이다. $s' = s'' \frown \langle t \rangle$이면 기호열의 (3)(iii)의 결합법칙과 귀납 가정에 의해
$$
\begin{aligned}
&\operatorname{cat}(s \frown s'' \frown \langle t \rangle) \\
&= \operatorname{cat}(s \frown s'') \frown t \\
&= \operatorname{cat}(s) \frown \operatorname{cat}(s'') \frown t \\
&= \operatorname{cat}(s) \frown \operatorname{cat}(s')
\end{aligned}
$$
이다. 기호열의 (3)(vi)에 의해 $\langle t_1, \dots, t_k \rangle = \langle t_1, \dots, t_{k-1} \rangle \frown \langle t_k \rangle$이므로 $k$에 대한 귀납법으로 $\operatorname{cat}(\langle t_1, \dots, t_k \rangle) = t_1 \frown \cdots \frown t_k$이다. 나오는 기호에 관한 것은 같은 귀납법과 기호열의 (6)(이어 붙인 기호열에 나오는 기호)으로 보인다.

**(2)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (1), (2), (3), (7)을 두 연산의 족에 쓴 것이다. 귀납은 그 (4)이다. 항의 경우 $P$를 갖는 기호열 전체의 집합을 $T$라 하면 (4)의 (a)는 가정 (a)이고, $s \in (\mathrm{Trm}_M \cap T)^*$이고 $\operatorname{len}(s) = k$이면 기호열의 (2)에 의해 $s = \langle t_1, \dots, t_k \rangle$($t_i$는 $P$를 갖는 $M$-항)이므로 가정 (b)에 의해 $o_f(s) = f t_1 \dots t_k \in T$이다. 논리식도 같다. $o_{\langle \neg \rangle}(\langle A \rangle) = \neg A$, $o_{\langle \ast \rangle}(\langle A, B \rangle) = \ast A B$, $o_{\langle \forall, x \rangle}(\langle A \rangle) = \forall x A$는 (1)에서 나온다.

**(3)** 항에 대한 귀납법으로 보인다. $\langle x \rangle$은 길이 $1$이고 첫째 기호가 변수이다. $f t_1 \dots t_k = \langle f \rangle \frown \operatorname{cat}(\langle t_1, \dots, t_k \rangle)$은 길이가 $1$ 이상이고 첫째 기호가 $f$이며, [[first-order-language|1차 언어]]의 (1)에 의해 $f$는 변수가 아니다. 나오는 기호는 (1)과 기호열의 (6)에 의해 $f$이거나 어떤 $t_i$에 나오는 기호이다. 거꾸로 닫힘의 (5)에 의해 $M$-항은 $\langle x \rangle$ 꼴이거나 어떤 $M$-항 $t_1, \dots, t_k$의 $f t_1 \dots t_k$이므로, 첫째 기호가 변수이면 앞의 꼴이고 아니면 뒤의 꼴이다.

논리식도 닫힘의 (5)에 의해 원자 논리식이거나, $M$-논리식 $B$, $C$와 변수 $x$로 $\neg B$, $\ast B C$, $\forall x B$, $\exists x B$ 가운데 하나이다. 이 꼴들의 첫째 기호는 차례로 $\bot$, 관계 기호 $R \in M$, $\doteq$ (원자 논리식의 세 꼴), $\neg$, $\ast$, $\forall$, $\exists$이고, 1차 언어의 (1)에 의해 이 기호들은 서로 다른 종류이거나 서로 다른 논리 기호이다. 그래서 첫째 기호가 꼴을 정하고, 첫째 기호가 관계 기호이면 그것은 원자 논리식 $R t_1 \dots t_k$의 $R$이므로 $M$의 원소이다. $\forall x B$의 둘째 기호는 $x$이다. 원자 논리식에 나오는 기호는 $\bot$, $R$, $\doteq$와 항에 나오는 기호(변수와 $M$의 항 기호)이므로 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$가 아니다. 나오는 기호에 관한 나머지는 논리식에 대한 귀납법과 (1)로 보인다. 명제 변수 $p_n = (1, n)$은 논리 기호도 변수도 어휘의 원소도 아니다. 항의 첫째 기호는 변수나 항 기호이고 논리식의 첫째 기호는 논리 기호나 관계 기호이므로 둘은 같을 수 없다.

**(4)** $M \subseteq M'$이면 $M$의 항 연산은 $M'$의 항 연산의 일부이므로, 닫힘의 (6)에 의해 $\mathrm{Trm}_M \subseteq \mathrm{Trm}_{M'}$이다. 그러면 $\mathrm{At}_M \subseteq \mathrm{At}_{M'}$이고, 논리식의 연산은 어휘와 무관하므로 닫힘의 (6)에 의해 $\mathrm{Frm}_M \subseteq \mathrm{Frm}_{M'}$이다.

뒷부분의 "이면" 쪽은 (3)이다($M$-항과 $M$-논리식에는 $M$의 원소인 비논리 기호만 나온다). 거꾸로를 보이려고, $M'$-항에 대한 귀납법으로 성질 "나오는 함수 기호와 매개 상수가 모두 $M$의 원소이면 $M$-항이다"를 보인다. $\langle x \rangle$은 $M$-항이다. $f t_1 \dots t_k$에 나오는 함수 기호와 매개 상수가 모두 $M$에 들면 $f \in M$이고 각 $t_i$에 대해서도 그러하므로(나오는 기호는 (1)), 귀납 가정에 의해 $t_i$는 $M$-항이고 $f t_1 \dots t_k$는 $M$-항이다. 논리식도 $M'$-논리식에 대한 귀납법으로 같게 보인다. 원자 논리식 $R t_1 \dots t_k$에서는 $R \in M$이고 각 $t_i$가 방금 본 것에 의해 $M$-항이다. 끝 문장은 [[first-order-language|1차 언어]]의 (4)의 $L(\mathfrak{a}) \cap (\mathrm{Fn} \cup \mathrm{Rel}) = L$에서 나온다.

**(5)** $K = \operatorname{Clo}_{R_o}(\emptyset)$으로 두자. 닫힘의 (6)에 의해 $K \subseteq \mathrm{Trm}_M$이다. $K$의 원소에 변수가 나오지 않는다는 것은 닫힘의 (4)로 보인다. (a)는 공집합에서 자명하고, $t_1, \dots, t_k$에 변수가 나오지 않으면 $f t_1 \dots t_k$에 나오는 기호는 $f$이거나 $t_i$에 나오는 기호이므로 변수가 아니다. 그래서 $K \subseteq \mathrm{CTrm}_M$이다. 거꾸로 항에 대한 귀납법으로 성질 "변수가 나오지 않으면 $K$의 원소이다"를 보인다. $\langle x \rangle$에는 변수가 나오므로 성립한다. $f t_1 \dots t_k$에 변수가 나오지 않으면 각 $t_i$에도 나오지 않으므로 귀납 가정에 의해 $t_i \in K$이고, $K$가 닫혀 있으므로 $f t_1 \dots t_k \in K$이다. 이 논법은 동시에 "$f t_1 \dots t_k$가 닫힌 항이면 각 $t_i$가 닫힌 항"과 그 거꾸로를 보여 준다.

$M$에 $0$자리 항 기호가 없으면 모든 항 연산이 전제가 있는 규칙이므로 닫힘의 (6)에 의해 $K = \emptyset$이다. $\mathfrak{a}_n$은 $L(\mathfrak{a})$의 $0$자리 항 기호이므로 $\langle \mathfrak{a}_n \rangle = o_{\mathfrak{a}_n}(\varepsilon) \in K$이다.

**(6)** $\langle \bot \rangle$은 정의에 의해 원자 $M$-논리식이다. 명제 논리식에 나오는 기호는 $\bot$, $\neg$, $\land$, $\lor$, $\to$이거나 명제 변수이고([[propositional-formula|명제 논리식]]의 (3)), $M$-논리식에는 명제 변수가 나오지 않으므로(3), 둘 다인 기호열에는 $\bot$, $\neg$, $\land$, $\lor$, $\to$만 나온다. 거꾸로 명제 논리식에 대한 귀납법(명제 논리식의 (2))으로 성질 "명제 변수가 나오지 않으면 $M$-논리식이다"를 보인다. 원자 논리식 가운데 $\langle \bot \rangle$은 $M$-논리식이고 $\langle p_n \rangle$에는 명제 변수가 나온다. $\neg A$나 $\ast A B$에 명제 변수가 나오지 않으면 $A$, $B$에도 나오지 않으므로(기호열의 (6)) 귀납 가정에 의해 $A$, $B$는 $M$-논리식이고, (2)에 의해 $\neg A$, $\ast A B$도 $M$-논리식이다.

**(7)**, **(8)** 정의이다. $\neg \bot$과 $((A \to B) \land (B \to A))$가 $M$-논리식이라는 것은 (2)이다.
:::

## 예시와 반례

:::example[산술의 언어의 항과 논리식]
[[first-order-language|1차 언어]]의 산술의 언어 $L_A$에서 $\dot{s}$는 한 자리, $\dot{+}$는 두 자리 함수 기호입니다. 기호열
$$
\dot{+}\, \dot{s}\, x_1\, \dot{0}
$$
은 $L_A$-항입니다. $\dot{0}$은 $0$자리이므로 $\langle \dot{0} \rangle$이 항이고, $\dot{s}\, x_1$이 항이며, 둘을 $\dot{+}$ 뒤에 붙인 것이 항이기 때문입니다. 화면에서는 $(\dot{s}(x_1) \mathbin{\dot{+}} \dot{0})$으로 적습니다. 길이는 $4$이고 변수 $x_1$이 나오므로 닫힌 항이 아닙니다. 이것과 $\dot{0}$을 같음 기호로 묶고 전칭 양화한 기호열
$$
\forall\, x_1\, {\doteq}\, \dot{+}\, \dot{s}\, x_1\, \dot{0}\, \dot{0}
$$
은 길이 $8$인 $L_A$-논리식이고, 화면에서는 $\forall x_1\, (\dot{s}(x_1) \mathbin{\dot{+}} \dot{0}) \doteq \dot{0}$으로 적습니다.
:::

:::example[함수 기호도 상수 기호도 없는 언어]
집합론의 언어 $\{\dot{\in}\}$에는 항 기호가 없으므로 $L$-항은 $\langle x_n \rangle$ 꼴뿐이고, (5)에 의해 닫힌 $L$-항은 없습니다. 그래도 $L(\mathfrak{a})$에는 닫힌 항 $\langle \mathfrak{a}_1 \rangle, \langle \mathfrak{a}_2 \rangle, \dots$가 있고, 그것이 $L(\mathfrak{a})$의 닫힌 항의 전부입니다. 원자 $L(\mathfrak{a})$-논리식은 $\bot$, $\dot{\in}\, u\, v$, ${\doteq}\, u\, v$($u$, $v$는 변수나 매개 상수 하나로 된 항) 꼴입니다.
:::

:::counterexample[자리수가 맞지 않는 기호열]
$L_A$에서 기호열 $\dot{s}\, x_1\, x_2 = \langle \dot{s}, x_1, x_2 \rangle$은 항이 아닙니다. 항이라면 첫째 기호가 한 자리 함수 기호 $\dot{s}$이므로 (3)에 의해 어떤 항 $t_1$로 $\dot{s}\, t_1$, 곧 $t_1 = \langle x_1, x_2 \rangle$이어야 하는데, $t_1$의 첫째 기호가 변수이므로 (3)에 의해 $t_1$의 길이가 $1$이어야 합니다. 화면 표기 $\dot{s}(x_1, x_2)$가 항을 적은 것처럼 보여도, 자리수가 맞지 않으면 항이 아닙니다.
:::

:::counterexample[양화사 다음에 변수가 아닌 것]
$L_A$에서 기호열 $\langle \forall, \dot{0} \rangle \frown \langle \bot \rangle$은 논리식이 아닙니다. 첫째 기호가 $\forall$이므로 논리식이라면 (3)에 의해 둘째 기호가 변수여야 하는데, $\dot{0}$은 상수 기호입니다. 매개 상수도 변수가 아니므로 $\langle \forall, \mathfrak{a}_1, \bot \rangle$도 논리식이 아닙니다.
:::

## 확인 질문

:::check[$\forall x_1\, \bot$ 은 논리식인가?]
그렇습니다. $\bot$이 논리식이므로 (2)에 의해 $\forall x_1 \bot = \langle \forall, x_1, \bot \rangle$은 논리식이고, 어느 어휘에서나 그렇습니다. 양화한 변수가 뒤에 나오지 않아도 됩니다.
:::

:::check[언어 $L_A$ 에서 $\dot{<}\, x_1$ 은 원자 논리식인가?]
아닙니다. $\dot{<}$는 두 자리 관계 기호이므로 원자 논리식이 되려면 뒤에 항이 두 개 와야 합니다. (3)에 의해 첫째 기호가 $\dot{<}$인 논리식은 $\dot{<}\, t_1 t_2$ 꼴이고, $t_1$, $t_2$의 길이가 $1$ 이상이므로 길이가 $3$ 이상입니다. $\langle \dot{<}, x_1 \rangle$은 길이가 $2$입니다.
:::

:::check[$\langle \mathfrak{a}_1 \rangle$ 은 $L$-항인가?]
아닙니다. 매개 상수는 어떤 언어 $L$에도 속하지 않으므로 $L$의 항 기호가 아니고, (3)에 의해 $L$-항에는 변수와 $L$의 항 기호만 나옵니다. $\langle \mathfrak{a}_1 \rangle$은 닫힌 $L(\mathfrak{a})$-항입니다.
:::
