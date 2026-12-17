---
title: 도출의 부호는 원시 재귀로 판정된다
title_en: Derivations Are Primitive Recursive
aliases: [도출의 부호, 판단의 부호, 증명 관계, Prf, 도출의 산술화, proof relation, coding derivations, derivation code]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D20", "03F03"]
level: undergrad
summary: 판단은 맥락의 원소들의 괴델 수를 늘어놓은 열의 부호와 결론의 괴델 수의 짝으로, 도출은 판단의 부호의 열의 부호로 나타낸다. 기호의 부호 전체가 원시 재귀인 언어에서 수가 도출의 부호인지는 원시 재귀 관계로 판정되고, 문장의 집합 Γ 의 괴델 수가 원시 재귀(재귀)이면 "d 는 맥락이 Γ 에 드는 A 의 도출의 부호이다"인 관계 Prf_Γ 도 원시 재귀(재귀)이며, Γ ⊢ A 는 Prf_Γ(d, ⌜A⌝) 인 d 가 있다는 것과 같다. 규칙의 증인을 유계 한정으로 찾으려고 닫힌 항의 대입이 남기는 기호와 길이, 변수 기호 하나를 다른 변수로 바꾸는 일을 함께 진술한다.
requires: [numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, code-of-finite-sequence, pairing-on-nonnegative-integers, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, decidable-set-and-relation, parameters-and-quantifier-rules, identity-rules, derivability-first-order, natural-deduction-propositional, closure-under-operations, substitution-of-closed-terms, free-variables-and-sentences, term-and-first-order-formula, first-order-language, structure-for-a-language, string-of-symbols, finite-set, image-of-finite-set, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Arithmetization of Syntax 장, Derivations in Natural Deduction 절, Proposition followsby, prob, Proposition deriv, Proposition prf-prim-rec, content/incompleteness/arithmetization-syntax/proofs-in-nd.tex:24–330"
    checked: original
    note: "출처는 도출을 나무로 두고 그 괴델 수를 ⟨0, …⟩, ⟨1, …⟩, ⟨2, …⟩, ⟨3, …⟩ 꼴의 열로 정의한다(24–61행). 버리지 않은 가정과 버리는 꼬리표를 판정하는 관계(102–137행, 265–303행)와, 마지막 추론이 바른지의 관계 Correct 를 규칙마다의 FollowsBy_R 로 정의한다(139–228행). 출처가 FollowsBy_R 을 실제로 적는 것은 ∧I(154–177행), =I(179–188행), →I(190–201행), ∃I(203–215행)이고, →E, =E, ∨E, ∀I 는 문제로 남긴다(230–247행. ∀I 는 고유 변수 조건을 판정해야 한다고 적는다). Proposition deriv(249–263행)는 모든 부분 나무의 마지막 추론이 바르다는 것으로 Deriv 를 정의하고, Proposition prf-prim-rec(305–330행)는 Γ 가 원시 재귀인 문장의 집합일 때 Prf_Γ 가 원시 재귀라고 한다. 이 항목은 수리논리 입문의 판단 (Γ₀, A) 의 형성열을 도출로 쓰므로 버리는 꼬리표가 없고, 맥락을 괴델 수를 늘어놓은 열의 부호로 나타내 집합 연산을 성분에 대한 유계 한정으로 판정한다. 열네 가지 꼴과 같음 규칙 두 꼴을 모두 원시 재귀 관계로 적었고, 증인의 상한을 (1), (2)와 고유 매개 상수를 새것으로 바꾸는 논법으로 정했다. 출처의 ∃I 의 판정은 a, x, t 를 모두 d 아래에서 찾는다(209–215행). (6)(iv)의 '⌜Γ⌝ 이 재귀이면 Prf_Γ 도 재귀'는 출처의 명제(원시 재귀인 Γ)를 넓힌 것이다. 예시 '같음 도입 하나로 된 도출' 은 출처의 FollowsBy_=I(179–188행: 전제가 없고 끝 논리식이 t = t 꼴인 경우)와 같은 규칙을, 예시 '같은 전제를 두 번 쓰는 도출' 은 출처의 FollowsBy_∧I(154–177행)와 같은 규칙을 판정해 본다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. =E 의 새 변수 상한과 기호 바꾸기 보조 사실, 모든 문장을 가르는 경우의 여집합 증인을 따라가 보고 OL fixed-point-lemma 를 원문으로"
updated: 2026-12-17
---

:::statement
괴델 수 $\ulcorner s \urcorner$, $\ulcorner Y \urcorner$, 기호의 부호 $\operatorname{sc}$, $\operatorname{sc}[M]$, $\operatorname{VarC}$, $\operatorname{PrmC}$, $\operatorname{Occ}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\ulcorner \mathrm{Sent}_M \urcorner$, $\ulcorner \mathrm{Frm}_M \urcorner$, $\ulcorner \mathrm{CTrm}_M \urcorner$, $\operatorname{FVC}$와 그 판정은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 것이며, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이다. $\operatorname{code}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 판단, 맥락, $\mathrm{Jdg}_L$, $\mathrm{Ax}_L$, 규칙의 이름은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이고, $R^L_{\mathrm{ND}}$, $\mathrm{Der}_L$, 도출은 [[identity-rules|같음 규칙]]의 것이며, $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 대입 $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이고, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 기호열, $\operatorname{len}$, $\frown$, "나온다"는 [[string-of-symbols|기호열]]의 것이다. 아래에서 $L$은 언어이다.

**맥락의 부호.** $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $(l)_i \in \ulcorner \mathrm{Sent}_{L(\mathfrak{a})} \urcorner$인 수 $l$을 **($L$의) 맥락의 부호**라 하고, 그때 $\operatorname{Occ}(\ulcorner D \urcorner, l)$인 $L(\mathfrak{a})$-문장 $D$ 전체의 집합을 $\operatorname{ctx}(l)$로 쓴다.

**판단의 부호.** $\operatorname{left}(j)$가 맥락의 부호이고 $\operatorname{right}(j) \in \ulcorner \mathrm{Sent}_{L(\mathfrak{a})} \urcorner$인 수 $j$를 **($L$의) 판단의 부호**라 하고, $\ulcorner A \urcorner = \operatorname{right}(j)$인 $L(\mathfrak{a})$-문장 $A$에 대해 $\operatorname{jdg}(j) = (\operatorname{ctx}(\operatorname{left}(j)), A)$로 쓴다. $\operatorname{jdg}(j)$를 $j$가 **나타내는 판단**이라 한다.

**도출의 부호.** 다음을 모두 만족하는 수 $d$를 **($L$의) 도출의 부호**라 하고, $\langle d \rangle$ ($d$는 도출의 부호) 전체인 $1$자리 관계를 $\operatorname{Drv}_L$로 쓴다.
- $\operatorname{lh}(d) \ge 1$이고, $1 \le i \le \operatorname{lh}(d)$인 모든 $i$에서 $(d)_i$는 판단의 부호이다.
- 길이 $\operatorname{lh}(d)$이고 $i$번째 항이 $\operatorname{jdg}((d)_i)$인 판단의 열이 $L$의 도출이다.

$\operatorname{Drv}_L(d)$이면 $(d)_{\operatorname{lh}(d)}$를 $d$의 **마지막 판단의 부호**라 한다.

**증명 관계.** $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$일 때, $d$가 도출의 부호이고 그 마지막 판단의 부호 $j$에서 $\operatorname{right}(j) = a$이며 $\operatorname{ctx}(\operatorname{left}(j)) \subseteq \Gamma$인 $\langle d, a \rangle$ 전체인 $2$자리 관계를 $\operatorname{Prf}_\Gamma$로 쓴다.

**기호 바꾸기.** 변수 $x$, $y$와 기호열 $s \in \Sigma^*$에서, $s$와 길이가 같고 $s(i) = x$인 자리에서는 $y$, 다른 자리에서는 $s(i)$인 기호열을 $\operatorname{rn}_{x,y}(s)$로 쓴다.

다음이 성립한다. (1), (2)에서 $M$은 어휘, $A$는 $M$-논리식, $t$는 닫힌 $M$-항, $x$는 변수이다.

1. (대입이 남기는 것)
   - (i) $\operatorname{len}(A) \le \operatorname{len}(A(t/x))$이고, $A$에 나오는 $x$ 아닌 기호는 모두 $A(t/x)$에 나온다.
   - (ii) $x \in \operatorname{FV}(A)$이면 $A(t/x) = u \frown t \frown w$인 기호열 $u$, $w$가 있고, 따라서 $\ulcorner t \urcorner \le \ulcorner A(t/x) \urcorner$이다.
2. (기호 바꾸기) $y$가 변수이고 $x$와 $y$가 둘 다 $A(t/x)$에 나오지 않으면, $E' = \operatorname{rn}_{x,y}(A)$는 $M$-논리식이고 $\operatorname{FV}(E') \subseteq (\operatorname{FV}(A) - \{x\}) \cup \{y\}$이며, 모든 닫힌 $M$-항 $s$에서 $E'(s/y) = A(s/x)$이다. 특히 $\operatorname{FV}(A) \subseteq \{x\}$이면 $\operatorname{FV}(E') \subseteq \{y\}$이다.
3. (판단의 부호) $l$이 맥락의 부호이면 $\operatorname{ctx}(l)$은 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이고, 그래서 $j$가 판단의 부호이면 $\operatorname{jdg}(j) \in \mathrm{Jdg}_L$이다. 거꾸로 $L$의 판단 $J$마다 $\operatorname{jdg}(j) = J$인 판단의 부호 $j$가 있고, 그런 $j$ 가운데 가장 작은 것이 있다. 맥락이 $\emptyset$인 판단을 나타내는 판단의 부호의 왼쪽 성분은 $0$뿐이다.
4. (도출의 부호는 원시 재귀) $\operatorname{sc}[L]$이 원시 재귀이면 $\operatorname{Drv}_L$은 원시 재귀 관계이다.
5. (도출되는 판단) $L$의 판단 $J$에서, $J \in \mathrm{Der}_L$인 것은 정확히 마지막 판단의 부호 $j$가 $\operatorname{jdg}(j) = J$인 도출의 부호가 있을 때이다.
6. (증명 관계) $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$라 하자.
   - (i) $\operatorname{Prf}_\Gamma(d, a)$이면 $a \in \ulcorner \mathrm{Sent}_{L(\mathfrak{a})} \urcorner$이다.
   - (ii) $L(\mathfrak{a})$-문장 $A$에서 $\Gamma \vdash_L A$인 것은 정확히 $\operatorname{Prf}_\Gamma(d, \ulcorner A \urcorner)$인 수 $d$가 있을 때이다.
   - (iii) $\operatorname{Prf}_\Gamma(d, a)$인 것은 정확히 $\operatorname{Drv}_L(d)$이고, $j = (d)_{\operatorname{lh}(d)}$, $l = \operatorname{left}(j)$로 두어 $\operatorname{right}(j) = a$이며 $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $(l)_i \in \ulcorner \Gamma \urcorner$일 때이다.
   - (iv) $\operatorname{sc}[L]$과 $\ulcorner \Gamma \urcorner$이 원시 재귀 관계이면 $\operatorname{Prf}_\Gamma$는 원시 재귀 관계이다. $\operatorname{sc}[L]$이 원시 재귀이고 $\ulcorner \Gamma \urcorner$이 재귀 관계이면 $\operatorname{Prf}_\Gamma$는 재귀 관계이다.
7. (산술의 언어) [[structure-for-a-language|L-구조]]의 (4)의 산술의 언어 $L_A$에서 $\operatorname{sc}[L_A]$는 원시 재귀이므로 (4)–(6)이 $L = L_A$에서 성립한다. 특히 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $A$가 $L_A$-문장이면 $\Gamma \vdash_{L_A} A$인 것은 정확히 $\operatorname{Prf}_\Gamma(d, \ulcorner A \urcorner)$인 $d$가 있을 때이다.
:::

:::english
Let $L$ be a language. A **context code** is a number $l$ all of whose components are Gödel numbers of $L(\mathfrak{a})$-sentences; $\operatorname{ctx}(l)$ is the set of those sentences. A **judgment code** is a number $j$ with $\operatorname{left}(j)$ a context code and $\operatorname{right}(j)$ the Gödel number of an $L(\mathfrak{a})$-sentence $A$; it represents the judgment $\operatorname{jdg}(j) = (\operatorname{ctx}(\operatorname{left}(j)), A)$. A **derivation code** is a number $d$ with $\operatorname{lh}(d) \ge 1$ whose components are judgment codes and whose represented judgments, in order, form a derivation; $\operatorname{Drv}_L$ is the set of derivation codes. For $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$, $\operatorname{Prf}_\Gamma(d, a)$ means that $d$ is a derivation code whose last judgment has conclusion with Gödel number $a$ and context contained in $\Gamma$. For variables $x$, $y$, $\operatorname{rn}_{x,y}(s)$ replaces every occurrence of the symbol $x$ in $s$ by $y$. Then:

1. $\operatorname{len}(A) \le \operatorname{len}(A(t/x))$, every symbol of $A$ other than $x$ occurs in $A(t/x)$, and if $x \in \operatorname{FV}(A)$ then $t$ is a block of $A(t/x)$, so $\ulcorner t \urcorner \le \ulcorner A(t/x) \urcorner$.
2. If neither $x$ nor $y$ occurs in $A(t/x)$, then $E' = \operatorname{rn}_{x,y}(A)$ is a formula with $\operatorname{FV}(E') \subseteq (\operatorname{FV}(A) - \{x\}) \cup \{y\}$ and $E'(s/y) = A(s/x)$ for every closed term $s$.
3. $\operatorname{jdg}(j)$ is a judgment, every judgment has a (least) judgment code, and the empty context is coded only by $0$.
4. If $\operatorname{sc}[L]$ is primitive recursive, so is $\operatorname{Drv}_L$.
5. $J \in \mathrm{Der}_L$ iff some derivation code has last judgment code representing $J$.
6. $\operatorname{Prf}_\Gamma(d, a)$ implies that $a$ is the Gödel number of a sentence; $\Gamma \vdash_L A$ iff $\operatorname{Prf}_\Gamma(d, \ulcorner A \urcorner)$ for some $d$; $\operatorname{Prf}_\Gamma$ is described by bounded quantification over the components of the last context; it is primitive recursive (recursive) when $\ulcorner \Gamma \urcorner$ is.
7. All this applies to the language of arithmetic $L_A$.
:::

:::idea
도출은 판단을 하나씩 적어 나간 목록이고, 각 판단은 공리이거나 앞에 적은 판단에서 규칙 하나로 나옵니다. 판단을 수로 바꾸려면 맥락이라는 유한집합을 수로 바꿔야 하는데, 원소들의 괴델 수를 아무 차례로 늘어놓은 열의 부호를 쓰면 됩니다. 같은 집합을 나타내는 부호가 여럿이지만, "이 두 맥락은 같은 집합인가", "이것은 저 둘의 합집합에서 하나를 뺀 것인가"는 성분마다 묻는 유계 한정으로 판정됩니다.

규칙의 판정에서 힘든 곳은 규칙이 판단에 드러나지 않는 것을 쓸 때입니다. $\forall\mathrm{E}$는 결론 $A(t/x)$만 보이고 $t$는 보이지 않으며, $=\mathrm{E}$는 전제 $A(t_1/x)$에서 어느 $t_1$이 $x$ 자리에서 왔는지 보이지 않고, $\forall\mathrm{I}$, $\exists\mathrm{E}$의 고유 매개 상수는 판단에서 사라질 수 있습니다. 이런 것을 유계 한정으로 찾으려면 판단의 부호로 누를 수 있는 증인이 늘 있어야 합니다. $x$가 정말 쓰였으면 $t$나 매개 상수는 판단 안에 남아 있어 그 부호보다 작고, 쓰이지 않았으면 작은 것으로 바꿔도 같은 판단이 나옵니다. $=\mathrm{E}$의 $A$는 $x$가 아닌 기호가 모두 전제에 남아 있으므로, $x$만 전제에 나오지 않는 작은 변수로 바꾸면 눌립니다. (1)과 (2)가 그 두 사실입니다.
:::

:::hint
(4)는 규칙의 전제 개수 $0$, $1$, $2$, $3$마다 원시 재귀 관계를 하나씩 정의하고, 그 관계가 "전제와 결론이 나타내는 판단들이 규칙을 이룬다"와 같다는 것을 규칙마다 보인다. 한 방향은 증인을 읽기만 하면 되고, 다른 방향은 증인의 상한을 보이는 일이다. (5)의 "있다" 방향은 도출의 각 판단에 가장 작은 판단의 부호를 붙인다.
:::

:::proof
아래에서 [[godel-numbering-of-strings|기호열의 괴델 수]]를 "괴델 수", [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]를 "판정", [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]를 "대입", [[code-of-finite-sequence|유한열의 부호]]를 "부호", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]을 "양화사 규칙", [[substitution-of-closed-terms|닫힌 항의 대입]]을 "닫힌 항의 대입"으로 줄여 쓰고 그 번호를 그대로 쓴다.

**(1)** 먼저 $M$-항 $r$에 대해 "$\operatorname{len}(r) \le \operatorname{len}(r(t/x))$이고, $r$에 나오는 $x$ 아닌 기호는 $r(t/x)$에 나오며, $x$가 $r$에 나오면 $r(t/x) = u \frown t \frown w$인 $u$, $w$가 있다"를 [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 항에 대한 귀납으로 보인다.
- $r = \langle x \rangle$이면 $r(t/x) = t$이고, 같은 항목의 (3)에 의해 $\operatorname{len}(t) \ge 1 = \operatorname{len}(r)$이다. $r$에 $x$ 아닌 기호는 없고, $t = \varepsilon \frown t \frown \varepsilon$이다.
- $r = \langle z \rangle$, $z \ne x$이면 $r(t/x) = r$이다.
- $r = f r_1 \dots r_k$이면 $r(t/x) = \langle f \rangle \frown r_1(t/x) \frown \cdots \frown r_k(t/x)$이다. [[string-of-symbols|기호열]]의 (3)(i)에 의해 길이는 더한 것이므로 귀납 가정에서 부등식이 나오고, 같은 항목의 (6)에 의해 $r$에 나오는 기호는 $f$이거나 어떤 $r_i$에 나오므로 둘째 주장이 나온다. $x$가 $r$에 나오면 $f \ne x$이므로 어떤 $r_i$에 나오고, 귀납 가정의 $r_i(t/x) = u' \frown t \frown w'$을 넣으면 된다.

다음으로 같은 세 주장을 $M$-논리식에 대해, 셋째 주장의 가정을 "$x \in \operatorname{FV}(A)$"로 바꿔 논리식에 대한 귀납으로 보인다. 원자 논리식에서는 닫힌 항의 대입의 정의에 의해 $A(t/x)$가 첫째 기호 뒤에 각 항 $r_i(t/x)$를 이어 붙인 것이므로 항의 경우와 같고, [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 원자 논리식에서 $x \in \operatorname{FV}(A)$는 $x$가 $A$에 나오는 것이다. $A = \neg B$, $(B \ast C)$이면 $A(t/x) = \neg\, B(t/x)$, $(B(t/x) \ast C(t/x))$이고 $\operatorname{FV}$는 부분의 합집합이므로 귀납 가정에서 나온다. $A = Q z B$이고 $z = x$이면 $A(t/x) = A$이고 $x \notin \operatorname{FV}(A)$이다. $z \ne x$이면 $A(t/x) = \langle Q, z \rangle \frown B(t/x)$이고 $x \in \operatorname{FV}(A)$이면 $x \in \operatorname{FV}(B)$이므로 귀납 가정에서 나온다. (ii)의 부등식은 괴델 수의 (3)이다.

**(2)** $y = x$이면 $E' = A$이므로 주장은 분명하다. $y \ne x$라 하자. (1)(i)에 의해 $A$에 나오는 $x$ 아닌 기호는 $A(t/x)$에 나오므로 $y$는 $A$에 나오지 않는다. 기호열의 (3), (6)과 $\operatorname{rn}_{x,y}$의 정의에 의해 $\operatorname{rn}_{x,y}(s \frown s') = \operatorname{rn}_{x,y}(s) \frown \operatorname{rn}_{x,y}(s')$이고, $x$ 아닌 기호 $b$에서 $\operatorname{rn}_{x,y}(\langle b \rangle) = \langle b \rangle$, $\operatorname{rn}_{x,y}(\langle x \rangle) = \langle y \rangle$이다.

항: $y$가 나오지 않는 $M$-항 $r$에서 "$\operatorname{rn}_{x,y}(r)$는 $M$-항이고, 거기 나오는 변수는 $y$이거나 $r$에 나오는 $x$ 아닌 변수이며, 모든 닫힌 $M$-항 $s$에서 $\operatorname{rn}_{x,y}(r)(s/y) = r(s/x)$"를 항에 대한 귀납으로 보인다. $r = \langle x \rangle$이면 $\operatorname{rn}_{x,y}(r) = \langle y \rangle$이고 $\langle y \rangle(s/y) = s = \langle x \rangle(s/x)$이다. $r = \langle z \rangle$, $z \ne x$이면 $z \ne y$이므로 두 쪽이 다 $\langle z \rangle$이다. $r = f r_1 \dots r_k$이면 $\operatorname{rn}_{x,y}(r) = f\, \operatorname{rn}_{x,y}(r_1) \dots \operatorname{rn}_{x,y}(r_k)$이므로 귀납 가정에서 나온다.

논리식: "$x$가 $A(t/x)$에 나오지 않고 $y$가 $A$에 나오지 않으면, $E' = \operatorname{rn}_{x,y}(A)$는 $M$-논리식이고 $\operatorname{FV}(E') \subseteq (\operatorname{FV}(A) - \{x\}) \cup \{y\}$이며 모든 닫힌 $s$에서 $E'(s/y) = A(s/x)$"를 논리식에 대한 귀납으로 보인다. 원자 논리식에서는 첫째 기호가 변수가 아니므로 $E'$은 그 기호 뒤에 각 항의 $\operatorname{rn}_{x,y}$를 이은 것이고, 항의 경우와 자유변수의 (2), 닫힌 항의 대입의 정의에서 나온다. $\neg$, $\ast$에서는 $(\neg B)(t/x) = \neg\, B(t/x)$, $(B \ast C)(t/x) = (B(t/x) \ast C(t/x))$이므로 가정이 부분으로 넘어가고, 결론은 귀납 가정과 대입의 정의에서 나온다. $A = Q z B$라 하자. $z = x$이면 $A(t/x) = A$에 $x$가 나오므로 가정에 어긋난다. 그래서 $z \ne x$이고 $A(t/x) = Q z\, B(t/x)$이므로 $x$는 $B(t/x)$에 나오지 않는다. $y$는 $A$에 나오지 않으므로 $z \ne y$이고 $y$는 $B$에 나오지 않는다. 그러면 $E' = Q z\, \operatorname{rn}_{x,y}(B)$이고, 귀납 가정에 의해
$$
\begin{aligned}
\operatorname{FV}(E') &= \operatorname{FV}(\operatorname{rn}_{x,y}(B)) - \{z\} \\
&\subseteq (\operatorname{FV}(A) - \{x\}) \cup \{y\}
\end{aligned}
$$
이고, $z \ne y$, $z \ne x$이므로 $E'(s/y) = Q z\, \operatorname{rn}_{x,y}(B)(s/y) = Q z\, B(s/x) = A(s/x)$이다.

**(3)** $l$이 맥락의 부호이면 $1 \le i \le \operatorname{lh}(l)$마다 $(l)_i \in \ulcorner \mathrm{Sent}_{L(\mathfrak{a})} \urcorner$이므로 $\ulcorner D \urcorner = (l)_i$인 $L(\mathfrak{a})$-문장 $D$가 있고, 괴델 수의 (2)(i)에 의해 하나뿐이다. 이 $D$를 $i$에서의 값으로 하는 함수 $\{1, \dots, \operatorname{lh}(l)\} \to \mathrm{Sent}_{L(\mathfrak{a})}$의 상은 괴델 수의 (6)에 의해 $\operatorname{ctx}(l)$이므로, [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\operatorname{ctx}(l)$은 유한집합이다. 판단 $J = (\Gamma, A)$에서 $\Gamma$는 유한집합이므로 전단사 $h : \{1, \dots, n\} \to \Gamma$가 있다. 기호열 $\langle \ulcorner h(1) \urcorner, \dots, \ulcorner h(n) \urcorner \rangle$의 부호를 $l$이라 하면 부호의 (3)(iii)에 의해 $l$은 맥락의 부호이고 $\operatorname{ctx}(l) = \Gamma$이며, [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (2)에 의해 $j = \operatorname{pair}(l, \ulcorner A \urcorner)$에서 $\operatorname{jdg}(j) = J$이다. 그런 $j$ 전체는 $0$ 이상인 정수의 공집합이 아닌 집합이므로 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 가장 작은 원소가 있다. $\operatorname{ctx}(l) = \emptyset$이면 $l$에 성분이 없으므로 $\operatorname{lh}(l) = 0$이고 부호의 (1), (3)(ii)에 의해 $l = 0$이다.

**(4)** $S = \ulcorner \mathrm{Sent}_{L(\mathfrak{a})} \urcorner$, $F = \ulcorner \mathrm{Frm}_{L(\mathfrak{a})} \urcorner$, $T = \ulcorner \mathrm{CTrm}_{L(\mathfrak{a})} \urcorner$로 둔다. 괴델 수의 (4)(iii)에 의해 $\operatorname{sc}[L(\mathfrak{a})]$가 원시 재귀이므로 판정의 (2), (4), (7)에 의해 셋은 원시 재귀이다. 대입의 (1)의 함수를
$$
\begin{gathered}
\operatorname{ng}(a) = \operatorname{conc}(7, a), \\
\operatorname{bi}_e(a, b) = \operatorname{conc}(\operatorname{conc}(e, a), b), \\
\operatorname{qu}_e(c, a) = \operatorname{conc}(\operatorname{app}(e, c), a)
\end{gathered}
$$
로 쓴다. 판단의 부호 $j$, $j_1$, $j_2$, $j_3$에 대해 늘 $l = \operatorname{left}(j)$, $a = \operatorname{right}(j)$, $l_k = \operatorname{left}(j_k)$, $a_k = \operatorname{right}(j_k)$로 쓴다. 다음 관계를 둔다.
- $\operatorname{Cx}(l)$: $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $(l)_i \in S$. $\operatorname{Jd}(j)$: $\operatorname{Cx}(\operatorname{left}(j))$이고 $\operatorname{right}(j) \in S$.
- $\operatorname{Un}(l, l_1, b_1, l_2, b_2, l_3, b_3)$: $c \le l + l_1 + l_2 + l_3$인 모든 $c$에서, $\operatorname{Occ}(c, l)$인 것과 "어떤 $k \in \{1, 2, 3\}$에서 $\operatorname{Occ}(c, l_k)$이고 $c \ne b_k$"인 것이 같다. $\operatorname{Eq}(l, l_1)$은 $\operatorname{Un}(l, l_1, 0, 0, 0, 0, 0)$이다.
- $\operatorname{NoOcc}(p, l)$: $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $\operatorname{Occ}(p, (l)_i)$가 아니다.
- $\operatorname{Qf}_e(c, g, a)$: $\operatorname{VarC}(c)$, $g \in F$, $c' < g$인 모든 $c'$에서 $\operatorname{FVC}(c', g)$이면 $c' = c$이고, $a = \operatorname{qu}_e(c, g)$이다.
- $\operatorname{AxC}(j)$: $\operatorname{lh}(l) \ge 1$이고 $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $(l)_i = a$.

이 관계들은 부호의 (4), (5), 괴델 수의 (4), (6), 판정의 (6), 대입의 (1), PRR의 (1)–(4)에 의해 원시 재귀이다. 맥락의 부호의 성분은 문장의 괴델 수이므로 괴델 수의 (2)(i)에 의해 $0$이 아니다.

*사실 가.* $l, l_1, l_2, l_3$이 맥락의 부호이고 각 $b_k$가 $0$이거나 $S$의 원소일 때, $b_k = 0$이면 $\Pi_k = \emptyset$, $b_k = \ulcorner B_k \urcorner$이면 $\Pi_k = \{B_k\}$로 두면, $\operatorname{Un}(l, l_1, b_1, l_2, b_2, l_3, b_3)$인 것은 정확히
$$
\operatorname{ctx}(l) = \bigcup_{k=1}^{3} (\operatorname{ctx}(l_k) - \Pi_k)
$$
일 때이다. 성분이 없는 $0$은 맥락의 부호이고 $\operatorname{ctx}(0) = \emptyset$이다. 부호의 (2)(i)에 의해 $l$이나 $l_k$의 성분은 그 부호보다 작으므로 $l + l_1 + l_2 + l_3$ 이하이다. 그래서 위 상한 아래의 $c$만 보아도 모든 성분을 본다. 문장 $D$와 $c = \ulcorner D \urcorner$에서 $\operatorname{Occ}(c, l_k)$이고 $c \ne b_k$인 것은 정확히 $D \in \operatorname{ctx}(l_k) - \Pi_k$일 때이고($c \ne 0$이므로 $b_k = 0$이면 $c \ne b_k$는 늘 참), 성분이 아닌 $c$에서는 두 쪽이 다 거짓이다. 특히 $\operatorname{AxC}(j)$인 것은 정확히 $\operatorname{jdg}(j) \in \mathrm{Ax}_L$일 때이다.

*사실 나.* $\operatorname{Qf}_e(c, g, a)$인 것은 정확히 변수 $x$와 $\operatorname{FV}(A) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식 $A$가 있어 $c = \operatorname{sc}(x)$, $g = \ulcorner A \urcorner$이고, $e = 23$이면 $a = \ulcorner \forall x A \urcorner$, $e = 27$이면 $a = \ulcorner \exists x A \urcorner$일 때이다. 괴델 수의 (4)(i), 판정의 (6), 대입의 (1)에서 나온다($\operatorname{FVC}(c', g)$이면 $c' < g$이므로 $c' < g$만 보면 된다). 이때 $p$가 매개 상수 $\mathfrak{a}$의 부호이면 대입의 (4)에 의해 $\operatorname{Sb}(g, c, 2p + 1) = \ulcorner A(\mathfrak{a}/x) \urcorner$이고, $t \in T$이면 $t$는 닫힌 $L(\mathfrak{a})$-항 $r$의 괴델 수이고 $\operatorname{Sb}(g, c, t) = \ulcorner A(r/x) \urcorner$이다.

**규칙의 판정.** $\operatorname{Ru}_0(j)$는 $l = 0$이고 $\exists t \le a\, [t \in T \land a = \operatorname{bi}_{31}(t, t)]$인 것이다. $\operatorname{Ru}_1(j_1, j)$는 다음 아홉 가운데 하나가 참인 것이다.
- ($\land\mathrm{E}$) $\operatorname{Eq}(l, l_1)$이고 $\exists b \le a_1\, [b \in S \land (a_1 = \operatorname{bi}_{11}(a, b) \lor a_1 = \operatorname{bi}_{11}(b, a))]$.
- ($\lor\mathrm{I}$) $\operatorname{Eq}(l, l_1)$이고 $\exists b \le a\, [b \in S \land (a = \operatorname{bi}_{15}(a_1, b) \lor a = \operatorname{bi}_{15}(b, a_1))]$.
- (${\to}\mathrm{I}$) $\exists b \le a\, [b \in S \land a = \operatorname{bi}_{19}(b, a_1) \land \operatorname{Un}(l, l_1, b, 0, 0, 0, 0)]$.
- ($\neg\mathrm{I}$) $a_1 = 3$이고 $\exists b \le a\, [b \in S \land a = \operatorname{ng}(b) \land \operatorname{Un}(l, l_1, b, 0, 0, 0, 0)]$.
- ($\bot\mathrm{I}$) $a_1 = 3$이고 $\operatorname{Eq}(l, l_1)$.
- ($\bot\mathrm{C}$) $a_1 = 3$이고 $\operatorname{Un}(l, l_1, \operatorname{ng}(a), 0, 0, 0, 0)$.
- ($\forall\mathrm{I}$) $\operatorname{Eq}(l, l_1)$이고 $\exists c \le a\, \exists g \le a\, \exists p \le K_1\, [\operatorname{Qf}_{23}(c, g, a) \land \operatorname{PrmC}(p) \land a_1 = \operatorname{Sb}(g, c, 2p + 1) \land \neg \operatorname{Occ}(p, g) \land \operatorname{NoOcc}(p, l_1)]$. 여기서 $K_1 = 8(2(a_1 + l_1) + 1)$이다.
- ($\forall\mathrm{E}$) $\operatorname{Eq}(l, l_1)$이고 $\exists c \le a_1\, \exists g \le a_1\, \exists t \le a + 49\, [\operatorname{Qf}_{23}(c, g, a_1) \land t \in T \land a = \operatorname{Sb}(g, c, t)]$.
- ($\exists\mathrm{I}$) $\operatorname{Eq}(l, l_1)$이고 $\exists c \le a\, \exists g \le a\, \exists t \le a_1 + 49\, [\operatorname{Qf}_{27}(c, g, a) \land t \in T \land a_1 = \operatorname{Sb}(g, c, t)]$.

$\operatorname{Ru}_2(j_1, j_2, j)$는 다음 다섯 가운데 하나가 참인 것이다.
- ($\land\mathrm{I}$) $a = \operatorname{bi}_{11}(a_1, a_2)$이고 $\operatorname{Un}(l, l_1, 0, l_2, 0, 0, 0)$.
- (${\to}\mathrm{E}$) $a_1 = \operatorname{bi}_{19}(a_2, a)$이고 $\operatorname{Un}(l, l_1, 0, l_2, 0, 0, 0)$.
- ($\neg\mathrm{E}$) $a_1 = \operatorname{ng}(a_2)$, $a = 3$이고 $\operatorname{Un}(l, l_1, 0, l_2, 0, 0, 0)$.
- ($\exists\mathrm{E}$) $a_2 = a$이고 $\exists c \le a_1\, \exists g \le a_1\, \exists p \le K_2\, [\operatorname{Qf}_{27}(c, g, a_1) \land \operatorname{PrmC}(p) \land \neg \operatorname{Occ}(p, g) \land \neg \operatorname{Occ}(p, a) \land H \land \operatorname{Un}(l, l_1, 0, l_2, h, 0, 0)]$. 여기서 $h = \operatorname{Sb}(g, c, 2p + 1)$, $K_2 = 8(2(a_1 + a_2 + l_2) + 1)$이고, $H$는 "$1 \le i \le \operatorname{lh}(l_2)$이고 $(l_2)_i \ne h$인 모든 $i$에서 $\operatorname{Occ}(p, (l_2)_i)$가 아니다"이다.
- ($=\mathrm{E}$) $\operatorname{Un}(l, l_1, 0, l_2, 0, 0, 0)$이고, $K_3 = 8a_2 + 12$로 두어 $\exists t_1 \le a_1\, \exists t_2 \le a_1\, \exists c \le K_3\, \exists g \le \operatorname{rep}(K_3, a_2)$로서 $a_1 = \operatorname{bi}_{31}(t_1, t_2)$, $t_1, t_2 \in T$, $\operatorname{Qf}_{23}(c, g, \operatorname{qu}_{23}(c, g))$이고, $a_2 = \operatorname{Sb}(g, c, t_1) \land a = \operatorname{Sb}(g, c, t_2)$이거나 $a_2 = \operatorname{Sb}(g, c, t_2) \land a = \operatorname{Sb}(g, c, t_1)$인 것.

$\operatorname{Ru}_3(j_1, j_2, j_3, j)$는 ($\lor\mathrm{E}$) $a_2 = a_3 = a$이고 $\exists b \le a_1\, \exists b' \le a_1\, [b, b' \in S \land a_1 = \operatorname{bi}_{15}(b, b') \land \operatorname{Un}(l, l_1, 0, l_2, b, l_3, b')]$인 것이다.

상한은 모두 원시 재귀 함수이고, 대입의 (4)에 의해 $\operatorname{Sb}$가 원시 재귀이므로 PRR의 (2)–(4)에 의해 $\operatorname{Ru}_0, \dots, \operatorname{Ru}_3$은 원시 재귀이다.

*사실 다.* 판단의 부호 $j_1, \dots, j_k$, $j$ ($k \le 3$)에서 $\operatorname{Ru}_k(j_1, \dots, j_k, j)$인 것은 정확히
$$
\begin{aligned}
&(\langle \operatorname{jdg}(j_1), \dots, \operatorname{jdg}(j_k) \rangle, \operatorname{jdg}(j)) \\
&\quad \in R^L_{\mathrm{ND}}
\end{aligned}
$$
일 때이다. 규칙의 목록([[natural-deduction-propositional|명제 논리의 자연연역]]과 같은 꼴인 양화사 규칙의 열 가지, 양화사 규칙 네 가지, [[identity-rules|같음 규칙]] 두 가지)에서 전제가 $0$개인 것은 $=\mathrm{I}$, $1$개인 것은 위 $\operatorname{Ru}_1$의 아홉, $2$개인 것은 위 $\operatorname{Ru}_2$의 다섯, $3$개인 것은 $\lor\mathrm{E}$이다. 각 꼴에서 두 방향을 보인다. 아래에서 $\operatorname{jdg}(j_k) = (\Gamma_k, A_k)$, $\operatorname{jdg}(j) = (\Gamma, C)$로 쓰고, 사실 가로 $\operatorname{Un}$, $\operatorname{Eq}$를 맥락의 등식으로 읽는다.

관계가 참이면 규칙이다: 증인 $b$, $t$ 등은 $S$, $T$의 원소이므로 문장이나 닫힌 항의 괴델 수이고, 대입의 (1)과 괴델 수의 (2)(i)에 의해 적힌 등식은 문장 사이의 등식이 된다. 예를 들어 ${\to}\mathrm{I}$에서 $b = \ulcorner B \urcorner$이면 $C = (B \to A_1)$이고 $\Gamma = \Gamma_1 - \{B\}$이므로 규칙 ${\to}\mathrm{I}$의 꼴이다. 양화사가 있는 꼴은 사실 나로 읽는다. $\forall\mathrm{I}$에서는 $C = \forall x A$, $A_1 = A(\mathfrak{a}/x)$이고, 괴델 수의 (6)에 의해 $\neg \operatorname{Occ}(p, g)$와 $\operatorname{NoOcc}(p, l_1)$은 $\mathfrak{a}$가 $A$에도 $\Gamma_1$에도 나오지 않는다는 것이다. $\exists\mathrm{E}$에서는 $A_1 = \exists x A$, $A_2 = C$, $h = \ulcorner A(\mathfrak{a}/x) \urcorner \in S$이고, $H$는 $\mathfrak{a}$가 $\Gamma_2 - \{A(\mathfrak{a}/x)\}$에 나오지 않는다는 것이며, $\Gamma = \Gamma_1 \cup (\Gamma_2 - \{A(\mathfrak{a}/x)\})$이다. $=\mathrm{E}$에서는 $\operatorname{Qf}_{23}(c, g, \operatorname{qu}_{23}(c, g))$가 $c = \operatorname{sc}(x)$, $g = \ulcorner A \urcorner$, $\operatorname{FV}(A) \subseteq \{x\}$를 준다.

규칙이면 관계가 참이다: 규칙의 꼴의 부분의 괴델 수를 증인으로 쓴다. 증인이 결론이나 전제의 논리식의 부분이면 대입의 (1)과 괴델 수의 (3)에 의해 그 괴델 수 이하이므로 적힌 상한 안에 있다. 남은 것은 다음 다섯 곳이다. 아래에서 $\mathfrak{a}_m$의 부호는 괴델 수의 (1)(ii)에 의해 $8(2m + 1)$이고, 문장 $D$에 나오는 기호의 부호는 괴델 수의 (3)에 의해 $\ulcorner D \urcorner$보다 작으며, 맥락의 부호 $l'$의 성분은 $l'$보다 작다(부호의 (2)(i)).
- ($=\mathrm{I}$) $C = t \doteq t$이면 $\ulcorner t \urcorner \le a$이고, $\Gamma = \emptyset$이므로 (3)에 의해 $l = 0$이다.
- ($\forall\mathrm{I}$) 규칙이 $(\Gamma_1, A(\mathfrak{a}/x))$에서 $(\Gamma_1, \forall x A)$라 하자. $x \in \operatorname{FV}(A)$이면 양화사 규칙의 (2)에 의해 $\mathfrak{a}$는 $A(\mathfrak{a}/x)$에 나오므로 $\operatorname{sc}(\mathfrak{a}) < a_1 \le K_1$이다. $x \notin \operatorname{FV}(A)$이면 $A(\mathfrak{a}/x) = A$이다. $m = a_1 + l_1$로 두면 $\operatorname{sc}(\mathfrak{a}_m) = K_1$은 $a_1$보다도, $\Gamma_1$의 원소의 괴델 수보다도 크므로 $\mathfrak{a}_m$은 $A$에도 $\Gamma_1$에도 나오지 않고, $A(\mathfrak{a}_m/x) = A$이다. 그래서 $p = K_1$이 증인이다.
- ($\forall\mathrm{E}$, $\exists\mathrm{I}$) 결론(또는 전제)이 $A(r/x)$라 하자. $x \in \operatorname{FV}(A)$이면 (1)(ii)에 의해 $\ulcorner r \urcorner \le \ulcorner A(r/x) \urcorner$이다. $x \notin \operatorname{FV}(A)$이면 닫힌 항의 대입의 (4)에 의해 $A(r/x) = A = A(\langle \mathfrak{a}_1 \rangle / x)$이고, $\ulcorner \langle \mathfrak{a}_1 \rangle \urcorner = 2 \cdot 24 + 1 = 49$이다. 어느 쪽이든 상한 $a + 49$(또는 $a_1 + 49$) 아래에 증인이 있다.
- ($\exists\mathrm{E}$) 규칙이 $(\Gamma_1, \exists x A)$와 $(\Gamma_2, C)$에서 $(\Gamma_1 \cup (\Gamma_2 - \{A(\mathfrak{a}/x)\}), C)$라 하자. $x \in \operatorname{FV}(A)$이고 $A(\mathfrak{a}/x) \in \Gamma_2$이면 $\mathfrak{a}$는 $A(\mathfrak{a}/x)$에 나오고 그 괴델 수는 $l_2$의 성분이므로 $\operatorname{sc}(\mathfrak{a}) < l_2 \le K_2$이다. 그렇지 않으면 $m = a_1 + a_2 + l_2$로 두고 $\mathfrak{a}' = \mathfrak{a}_m$을 쓴다. $\operatorname{sc}(\mathfrak{a}') = K_2$이므로 $\mathfrak{a}'$은 $A$, $C$, $\Gamma_2$의 어느 원소에도 나오지 않는다. $x \notin \operatorname{FV}(A)$이면 $A(\mathfrak{a}'/x) = A = A(\mathfrak{a}/x)$이다. $x \in \operatorname{FV}(A)$이고 $A(\mathfrak{a}/x) \notin \Gamma_2$이면, $\mathfrak{a}'$은 $A(\mathfrak{a}'/x)$에 나오지만 $\Gamma_2$의 원소에는 나오지 않으므로 $A(\mathfrak{a}'/x) \notin \Gamma_2$이고, 두 경우 모두 $\Gamma_2 - \{A(\mathfrak{a}'/x)\} = \Gamma_2 - \{A(\mathfrak{a}/x)\}$이다. 그래서 $\mathfrak{a}'$으로 같은 결론이 나오고 고유 매개 상수 조건도 성립하며, $p = K_2$가 증인이다.
- ($=\mathrm{E}$) 규칙의 둘째 전제를 $B_1 = A(t_1/x)$ (첫 꼴) 또는 $A(t_2/x)$ (둘째 꼴)로 쓰고 $a_2 = \ulcorner B_1 \urcorner$이라 하자. (1)(i)에 의해 $\operatorname{len}(A) \le \operatorname{len}(B_1) \le a_2$이고 $A$에 나오는 $x$ 아닌 기호의 부호는 $a_2$보다 작다. $x$가 $B_1$에 나오면 $\operatorname{sc}(x) < a_2$이므로 $A$의 모든 기호의 부호가 $K_3$ 이하이고, 부호의 (2)(iv)에 의해 $\ulcorner A \urcorner \le \operatorname{rep}(K_3, a_2)$이다. 그래서 $c = \operatorname{sc}(x)$, $g = \ulcorner A \urcorner$가 증인이다. $x$가 $B_1$에 나오지 않으면 $y = x_{a_2 + 1}$로 둔다. $\operatorname{sc}(y) = 4(2a_2 + 3) = K_3 > a_2$이므로 $y$는 $B_1$에 나오지 않는다. (2)를 $t = t_1$ (또는 $t_2$)에 쓰면 $E' = \operatorname{rn}_{x,y}(A)$는 $\operatorname{FV}(E') \subseteq \{y\}$인 $L(\mathfrak{a})$-논리식이고 $E'(t_1/y) = A(t_1/x)$, $E'(t_2/y) = A(t_2/x)$이다. $E'$의 기호는 $y$이거나 $A$에 나오는 $x$ 아닌 기호이므로 부호가 $K_3$ 이하이고, $\operatorname{len}(E') = \operatorname{len}(A) \le a_2$이다. 그래서 $c = \operatorname{sc}(y)$, $g = \ulcorner E' \urcorner$이 증인이다.

**$\operatorname{Drv}_L$.** 사실 가, 다에 의해 다음 관계 $D'$은 $\operatorname{Drv}_L$과 같다: $\operatorname{lh}(d) \ge 1$이고, $1 \le i \le \operatorname{lh}(d)$인 모든 $i$에서 $\operatorname{Jd}((d)_i)$이며, $\operatorname{AxC}((d)_i)$이거나 $\operatorname{Ru}_0((d)_i)$이거나, $1 \le p, q, r < i$인 어떤 $p$, $q$, $r$에서 $\operatorname{Ru}_1((d)_p, (d)_i)$, $\operatorname{Ru}_2((d)_p, (d)_q, (d)_i)$, $\operatorname{Ru}_3((d)_p, (d)_q, (d)_r, (d)_i)$ 가운데 하나가 참이다. 실제로 $\sigma$를 $i$번째 항이 $\operatorname{jdg}((d)_i)$인 판단의 열이라 하면, [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 형성열의 정의에 의해 $\sigma$가 도출인 것은 각 $i$에서 $\sigma(i) \in \mathrm{Ax}_L$이거나, 규칙 $(s, \sigma(i)) \in R^L_{\mathrm{ND}}$로서 $s$의 항이 모두 $\sigma(1), \dots, \sigma(i - 1)$ 가운데 있는 것이 있을 때이다. $s$의 길이는 $0$부터 $3$이고, $s$의 항이 $\sigma(p), \sigma(q), \sigma(r)$ ($p, q, r < i$)이라는 것을 사실 다로 옮기면 $D'$의 조건이 된다. $D'$은 부호의 (4), (5), PRR의 (2)–(4)에 의해 원시 재귀이다.

**(5)** $J \in \mathrm{Der}_L$이면 [[identity-rules|같음 규칙]]의 (5)에 의해 $J$의 도출 $\sigma$가 있고 그 길이 $n$은 $1$ 이상이다. $1 \le i \le n$마다 (3)에 의해 $\operatorname{jdg}(j) = \sigma(i)$인 가장 작은 판단의 부호 $j_i$가 있다. $d = \operatorname{code}(\langle j_1, \dots, j_n \rangle)$로 두면 부호의 (3)(ii), (iii)에 의해 $\operatorname{lh}(d) = n$, $(d)_i = j_i$이므로 $d$는 도출의 부호이고 마지막 판단의 부호가 $J$를 나타낸다. 거꾸로 그런 $d$가 있으면 $\operatorname{jdg}((d)_i)$의 열은 $J$의 도출이므로 같은 규칙의 (5)에 의해 $J \in \mathrm{Der}_L$이다.

**(6)** (i)은 마지막 판단의 부호가 판단의 부호라는 것이다. (ii): $\Gamma \vdash_L A$이면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 정의에 의해 $(\Gamma_0, A) \in \mathrm{Der}_L$인 유한집합 $\Gamma_0 \subseteq \Gamma$가 있고, (5)의 $d$에서 $\operatorname{Prf}_\Gamma(d, \ulcorner A \urcorner)$이다. 거꾸로 $\operatorname{Prf}_\Gamma(d, \ulcorner A \urcorner)$이면 마지막 판단의 부호 $j$에서 $\operatorname{jdg}(j) = (\Gamma_0, A)$, $\Gamma_0 \subseteq \Gamma$이고 (5)에 의해 $(\Gamma_0, A) \in \mathrm{Der}_L$이다. (iii): $(l)_i \in \ulcorner \Gamma \urcorner$인 것은 괴델 수의 (2)(i)에 의해 $(l)_i$가 나타내는 문장이 $\Gamma$의 원소라는 것이다. (iv): (iii)의 꼴은 $\operatorname{Drv}_L$, $\operatorname{lh}$, 성분, $\operatorname{left}$, $\operatorname{right}$와 $\ulcorner \Gamma \urcorner$에 대한 유계 한정 $\forall i \le \operatorname{lh}(l)$로 이루어지므로 PRR의 (2)–(4)에 의해 원시 재귀이고, $\ulcorner \Gamma \urcorner$이 재귀 관계일 때는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (3), (6)에 의해 재귀 관계이다.

**(7)** 괴델 수의 (4)(iii)이다. 자유롭게 나오는 변수와 문장의 (1)에 의해 $\mathrm{Sent}_{L_A} \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이다.
:::

:::example[같은 전제를 두 번 쓰는 도출]
$\ulcorner \langle \bot \rangle \urcorner = 3$이고 성분이 $3$ 하나인 부호는 $\operatorname{app}(0, 3) = 7$이므로 $\operatorname{ctx}(7) = \{\bot\}$이다. $j_1 = \operatorname{pair}(7, 3) = 2^7 \cdot 7 - 1 = 895$는 공리 $(\{\bot\}, \bot)$를 나타낸다. $\ulcorner (\bot \land \bot) \urcorner$의 성분은 $5, 1, 1$이므로 이 수는 $\operatorname{app}(\operatorname{app}(11, 1), 1) = 2^{6144} \cdot 3$이고, $j_2 = \operatorname{pair}(7, 2^{6144} \cdot 3)$은 판단 $(\{\bot\}, (\bot \land \bot))$를 나타낸다. $d = \operatorname{code}(\langle j_1, j_2 \rangle)$에서 첫째 항은 $\operatorname{AxC}$이고, 둘째 항은 $p = q = 1$로 $\land\mathrm{I}$의 꼴 $\operatorname{Ru}_2((d)_1, (d)_1, (d)_2)$를 만족한다. 맥락의 등식 $\{\bot\} = \{\bot\} \cup \{\bot\}$이 $\operatorname{Un}(7, 7, 0, 7, 0, 0, 0)$이다. 그래서 $\operatorname{Drv}_\emptyset(d)$이고 $\operatorname{Prf}_{\{\bot\}}(d, 2^{6144} \cdot 3)$이다.
:::

:::example[같음 도입 하나로 된 도출]
$L = L_A$에서 $\ulcorner \dot{0} \doteq \dot{0} \urcorner$의 성분은 $15, 48, 48$이고 그 값은 $a = 2^{2^{31} \cdot 97} \cdot 97$이다. $j = \operatorname{pair}(0, a) = 2a$는 판단 $(\emptyset, \dot{0} \doteq \dot{0})$를 나타내고, $t = 97 = \ulcorner \dot{0} \urcorner$이 $\operatorname{Ru}_0(j)$의 증인이다. $d = \operatorname{code}(\langle j \rangle) = 2j + 1 = 4a + 1$은 도출의 부호이고, 모든 $\Gamma$에서 $\operatorname{Prf}_\Gamma(4a + 1, a)$이다.
:::

:::counterexample[x 가 전제에 남아 있는 같음 제거]
$=\mathrm{E}$의 증인을 "변수를 $B_1$에 나오지 않는 것으로 바꾼다"로만 찾으면 안 되는 경우가 있다. $A = (x_1 \doteq \dot{0} \land \forall x_1\, x_1 \doteq x_1)$, $t_1 = \dot{0}$이면 $B_1 = A(\dot{0}/x_1) = (\dot{0} \doteq \dot{0} \land \forall x_1\, x_1 \doteq x_1)$에 $x_1$이 나온다. $\operatorname{rn}_{x_1,y}(A)$는 묶인 $x_1$까지 $y$로 바꾸므로 $(y \doteq \dot{0} \land \forall y\, y \doteq y)$이고, 이것에 $\dot{s}\dot{0}$을 대입하면 $(\dot{s}\dot{0} \doteq \dot{0} \land \forall y\, y \doteq y)$로 $A(\dot{s}\dot{0}/x_1)$과 다르다. 그래서 (2)는 $x$가 $A(t/x)$에 나오지 않는다고 가정하고, 증명은 이 경우 $x$ 자신을 쓴다. 이때는 $\operatorname{sc}(x_1) = 12$가 $\ulcorner B_1 \urcorner$보다 작으므로 따로 누를 필요가 없다.
:::

:::check[Prf_∅(d, a) 이면 a 는 무엇의 괴델 수인가?]
(6)(ii)와 그 증명에 의해, 마지막 판단의 맥락이 $\emptyset$의 부분집합, 곧 $\emptyset$이므로 $a$는 $\vdash_L A$인 $L(\mathfrak{a})$-문장 $A$의 괴델 수이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (1)에 의해 $A$는 $L$의 정리이다.
:::
