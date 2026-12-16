---
title: 만족은 자유변수의 값으로 정해진다
title_en: Satisfaction Depends Only on Free Variables
aliases: [닫힌 항의 값, 문장이 참이다, 구조에서 참, 모형, M ⊨ A, extensionality of assignments, truth of a sentence in a structure, model of a set of sentences]
kind: proposition
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 두 할당이 항이나 논리식의 자유변수에서 같은 값을 가지면 항의 값과 만족이 같다. 그래서 닫힌 항의 값은 할당에 기대지 않고, 문장은 모든 할당이 만족시키거나 어떤 할당도 만족시키지 않으며, 앞의 경우 문장이 구조에서 참이라 하고 구조를 그 모형이라 한다. 문장의 참은 연결사와 양화사에 따라 판정된다.
requires: [satisfaction-in-a-structure, structure-for-a-language, free-variables-and-sentences, term-and-first-order-formula, set-operations, subset, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Variable Assignments 절, 설명, Proposition 항의 값은 자유변수에만 기댄다, Proposition 만족은 자유변수에만 기댄다, 연습문제, Corollary 문장의 만족, Definition 구조에서 참인 문장, Definition 문장의 집합의 모형, 문장의 만족과 양화 문장의 명제, 연습문제, content/first-order-logic/syntax-and-semantics/assignments.tex:13–351; Covered Structures 절, Definition Value of closed terms, 예, content/first-order-logic/syntax-and-semantics/covered-structures.tex:13–66; Substitution 절의 예, content/first-order-logic/syntax-and-semantics/substitution.tex:100–113; Theories 절의 페아노 산술 예, content/first-order-logic/models-theories/theories.tex:40–60"
    checked: original
    note: "출처의 Proposition valindep(assignments.tex:29–55)는 두 할당이 항 t 의 변수에서 같으면 t 의 값이 같다는 것을 항에 대한 귀납으로, Proposition satindep(57–196)은 두 할당이 A 의 자유변수에서 같으면 만족이 같다는 것을 논리식에 대한 귀납으로 증명하고, 이 항목의 (1)과 (2)이다. 출처의 증명은 원자 논리식, 연결사, ∃, ∀ 의 경우를 나누며 양화의 경우에 s_1[m/x]와 s_2[m/x]가 B 의 자유변수에서 같음을 쓴다. 이 항목의 증명도 같은 길이다. 출처 91행은 원자 논리식의 경우에 t_1 자리에 t_i 를 적었고, 181–182행은 s_1[m/x]와 s_2[m/x]를 둘 다 s[m/x]로 적었다. Corollary sat-sentence(213–226행)는 문장이 어떤 할당에서 만족되면 모든 할당에서 만족된다고 적고, 이 항목의 (3)이다. 출처의 Definition(228–233행)은 모든 할당이 만족시킬 때 M ⊨ A 로 쓰고 235행은 이것을 'A 가 M 에서 참이다'라고 읽으며, 239–244행은 문장의 집합 Γ 의 모든 원소에서 그럴 때 M ⊨ Γ 로 쓴다. 이 항목은 'M 은 Γ 의 모형'이라는 말도 함께 둔다. Proposition sentence-sat-true(246–249행)는 문장 A 에서 M ⊨ A 인 것과 어떤 할당이 A 를 만족시키는 것이 같다고 하고 증명을 연습문제로 남기며(251–253행), 이 항목의 (3)이 그것을 증명한다. Proposition sat-quant(259–268행)는 FV(A) ⊆ {x} 일 때 ∀x A 와 ∃x A 의 참을 '모든/어떤 할당에서 A 가 만족된다'로 바꾸어 말하고 증명을 연습문제로 남긴다(270–276행). 이 항목의 (5)가 그것이고 증명을 적었다. (4)의 문장의 연결사 조건은 출처의 이 절에 진술로 없고, 출처의 Satisfaction 절의 정의(satisfaction.tex:101–150)를 문장에 쓴 것이다. 다만 278–351행의 첫 연습문제가 할당 없이 정의하는 문장의 참(⊩)의 연결사 조항(300–316행)은 (4)와 같은 꼴이고, 그 연습문제가 증명하라는 동치에서 자유변수가 없는 경우가 ⊩ 와 ⊨ 의 일치이다. 278–351행의 연습문제는 할당 없이 상수를 바꾼 구조 M[a/c]로 문장의 참을 정의하는 다른 길과 스콜렘 정규형을 묻는다. 출처의 Covered Structures 절은 닫힌 항의 값 Val^M(t)를 상수와 f(t_1, …, t_n)의 두 경우로 따로 정의하고(covered-structures.tex:17–29), 이 항목은 그것을 할당 아래의 값이 할당에 기대지 않는다는 것으로 얻어 (1)의 끝 문장에 둔다. 같은 절 36–66행의 예는 수의 구조에서 닫힌 항 two × (three + zero)의 값 6 을 계산하고, 예 '닫힌 항의 값'은 같은 종류의 계산을 𝔑 에서 한 것이다. 예 '$\\mathfrak{N}$ 에서 참인 문장'의 첫 문장 ∀x_1 ∃x_2 x_1 < x_2 는 출처의 대입 절이 다른 목적(대입의 예)으로 드는 ∀x ∃y x < y(substitution.tex:107)와 같은 꼴이고, 둘째 문장은 출처 theories.tex:45 의 페아노 산술의 공리 ∀x ¬ 0 = x′ 와 같은 내용을 𝔑 에서 확인한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$M$-항, $M$-논리식, $\mathrm{Frm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$, $M$-문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 그 표기는 [[structure-for-a-language|L-구조]]의 것이고, 할당, $\operatorname{Asg}(D)$, $s[a/x]$, 항의 값 $t^{\mathfrak{M}}[s]$, $\operatorname{Sat}_{\mathfrak{M}}$, $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M} = (D, I)$는 $M$-구조, $s$, $s'$은 $D$ 위의 할당, $x$는 변수이다. 변수의 집합 $V$에서 "$s$와 $s'$이 $V$에서 같다"는 것은 $V$의 모든 원소 $y$에서 $s(y) = s'(y)$라는 것이다.

1. (항) $M$-항 $t$에서 $s$와 $s'$이 $\operatorname{FV}(t)$에서 같으면 $t^{\mathfrak{M}}[s] = t^{\mathfrak{M}}[s']$이다. 특히 닫힌 $M$-항 $t$의 값은 할당에 기대지 않고, 그 값을 $t^{\mathfrak{M}}$으로 쓴다. $0$자리 항 기호 $c$에서 $\langle c \rangle^{\mathfrak{M}} = c^{\mathfrak{M}}$이고, $k \ge 1$인 $k$자리 항 기호 $f$와 닫힌 $M$-항 $t_1, \dots, t_k$에서 $(f t_1 \dots t_k)^{\mathfrak{M}} = f^{\mathfrak{M}}(t_1^{\mathfrak{M}}, \dots, t_k^{\mathfrak{M}})$이다.
2. (논리식) $M$-논리식 $A$에서 $s$와 $s'$이 $\operatorname{FV}(A)$에서 같으면, $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M} \models A[s']$일 때이다.
3. (문장의 참) $A$가 $M$-문장이면 $\operatorname{Sat}_{\mathfrak{M}}(A)$는 $\emptyset$이거나 $\operatorname{Asg}(D)$이다. 그래서 모든 할당이 $A$를 만족시키는 것은 정확히 어떤 할당이 $A$를 만족시킬 때이다. 이때 $A$가 $\mathfrak{M}$에서 **참**(true in $\mathfrak{M}$)이라 하고 $\mathfrak{M} \models A$로 쓰며, 그렇지 않으면 $\mathfrak{M} \not\models A$로 쓴다. $M$-문장의 집합 $\Gamma$의 모든 원소 $A$에서 $\mathfrak{M} \models A$이면 $\mathfrak{M} \models \Gamma$로 쓰고, $\mathfrak{M}$을 $\Gamma$의 **모형**(model)이라 한다. $A$의 모형은 $\{A\}$의 모형이다. 이 "모형"은 확률 강의의 "에렌페스트 모형" 같은 이름에 쓰인 낱말과 다른 뜻이다.
4. (문장의 연결사) $A$, $B$가 $M$-문장이면 다음이 성립한다.
   - (i) $\mathfrak{M} \not\models \bot$이고 $\mathfrak{M} \models \top$이다.
   - (ii) $\mathfrak{M} \models \neg A$인 것은 정확히 $\mathfrak{M} \not\models A$일 때이다. 그래서 $\mathfrak{M} \models A$와 $\mathfrak{M} \models \neg A$ 가운데 정확히 하나가 성립한다.
   - (iii) $\mathfrak{M} \models (A \land B)$인 것은 정확히 $\mathfrak{M} \models A$이고 $\mathfrak{M} \models B$일 때이고, $\mathfrak{M} \models (A \lor B)$인 것은 정확히 둘 가운데 적어도 하나가 성립할 때이다. $\mathfrak{M} \models (A \to B)$인 것은 정확히 $\mathfrak{M} \not\models A$이거나 $\mathfrak{M} \models B$일 때이고, $\mathfrak{M} \models (A \leftrightarrow B)$인 것은 정확히 두 참이 둘 다 성립하거나 둘 다 성립하지 않을 때이다.
5. (양화 문장) $A$가 $\operatorname{FV}(A) \subseteq \{x\}$인 $M$-논리식이라 하자. 그러면 $\forall x A$와 $\exists x A$는 $M$-문장이고 다음이 성립한다.
   - (i) $a \in D$일 때, $\mathfrak{M} \models A[s[a/x]]$인지는 $s$에 기대지 않는다.
   - (ii) $\mathfrak{M} \models \forall x A$인 것은 정확히 모든 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이고, 정확히 모든 할당이 $A$를 만족시킬 때이다.
   - (iii) $\mathfrak{M} \models \exists x A$인 것은 정확히 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이고, 정확히 어떤 할당이 $A$를 만족시킬 때이다.
6. (모형과 부분집합) $\Gamma$, $\Gamma'$이 $M$-문장의 집합이면, 모든 $M$-구조는 $\emptyset$의 모형이고, $\Gamma' \subseteq \Gamma$이고 $\mathfrak{M} \models \Gamma$이면 $\mathfrak{M} \models \Gamma'$이며, $\mathfrak{M} \models \Gamma \cup \Gamma'$인 것은 정확히 $\mathfrak{M} \models \Gamma$이고 $\mathfrak{M} \models \Gamma'$일 때이다.
:::

:::english
Let $\mathfrak{M} = (D, I)$ be an $M$-structure and $s$, $s'$ assignments.

1. If $s$ and $s'$ agree on $\operatorname{FV}(t)$, then $t^{\mathfrak{M}}[s] = t^{\mathfrak{M}}[s']$. Hence the value of a closed term does not depend on the assignment; we write it $t^{\mathfrak{M}}$, and $\langle c \rangle^{\mathfrak{M}} = c^{\mathfrak{M}}$, $(f t_1 \dots t_k)^{\mathfrak{M}} = f^{\mathfrak{M}}(t_1^{\mathfrak{M}}, \dots, t_k^{\mathfrak{M}})$.
2. If $s$ and $s'$ agree on $\operatorname{FV}(A)$, then $\mathfrak{M} \models A[s]$ iff $\mathfrak{M} \models A[s']$.
3. For a sentence $A$, $\operatorname{Sat}_{\mathfrak{M}}(A)$ is $\emptyset$ or $\operatorname{Asg}(D)$, so $A$ is satisfied by every assignment iff by some assignment; then $A$ is **true** in $\mathfrak{M}$, written $\mathfrak{M} \models A$. If every member of a set $\Gamma$ of sentences is true in $\mathfrak{M}$, we write $\mathfrak{M} \models \Gamma$ and call $\mathfrak{M}$ a **model** of $\Gamma$.
4. For sentences: $\bot$ is false, $\top$ is true, exactly one of $A$ and $\neg A$ is true, and $\land$, $\lor$, $\to$, $\leftrightarrow$ behave truth-functionally.
5. If $\operatorname{FV}(A) \subseteq \{x\}$, whether $\mathfrak{M} \models A[s[a/x]]$ does not depend on $s$; $\mathfrak{M} \models \forall x A$ iff this holds for all $a \in D$ iff every assignment satisfies $A$, and $\mathfrak{M} \models \exists x A$ iff it holds for some $a \in D$ iff some assignment satisfies $A$.
6. Every structure is a model of $\emptyset$; a model of $\Gamma$ is a model of every subset of $\Gamma$; and $\mathfrak{M} \models \Gamma \cup \Gamma'$ iff $\mathfrak{M} \models \Gamma$ and $\mathfrak{M} \models \Gamma'$.
:::

## 증명

:::idea
할당이 바뀌어도 자유변수의 값이 그대로이면 결과가 그대로라는 것을, 항과 논리식의 짜임새를 따라 귀납법으로 보입니다. 성질 안에 "모든 할당의 쌍에 대해"를 넣어 두면, 양화사의 경우에 $x$의 값만 바꾼 두 할당 $s[a/x]$, $s'[a/x]$에 귀납 가정을 쓸 수 있습니다. 문장은 자유변수가 없으므로 아무 두 할당이나 "자유변수에서 같다"는 조건을 만족하고, 그래서 모두 만족시키거나 모두 만족시키지 않습니다.
:::

:::hint
- 양화의 경우 $\operatorname{FV}(Q x B) = \operatorname{FV}(B) - \{x\}$입니다. $s$와 $s'$이 이 집합에서 같으면 $s[a/x]$와 $s'[a/x]$는 $\operatorname{FV}(B)$에서 같습니다.
- (3)의 "어떤 할당이 만족시키면 모든 할당이" 방향에는 정의역이 공집합이 아니어서 할당이 있다는 것은 필요 없고, "모든 할당이 만족시키면 어떤 할당이" 방향에 필요합니다.
:::

:::proof
**(1)** 항에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로, 모든 $M$-항 $t$가 "$\operatorname{FV}(t)$에서 같은 모든 할당 $s$, $s'$에서 $t^{\mathfrak{M}}[s] = t^{\mathfrak{M}}[s']$"라는 성질을 가짐을 보인다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)와 [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)을 쓴다. $t = \langle y \rangle$이면 $\operatorname{FV}(t) = \{y\}$이므로 $s(y) = s'(y)$이고, 두 값은 $s(y)$와 $s'(y)$이다. $t = f t_1 \dots t_k$이고 $k \ge 1$이면 $\operatorname{FV}(t) = \operatorname{FV}(t_1) \cup \dots \cup \operatorname{FV}(t_k)$이므로 $s$와 $s'$은 각 $\operatorname{FV}(t_i)$에서 같고, 귀납 가정에 의해 $t_i^{\mathfrak{M}}[s] = t_i^{\mathfrak{M}}[s']$이므로
$$
\begin{aligned}
t^{\mathfrak{M}}[s] &= f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s]) \\
&= f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s'], \dots, t_k^{\mathfrak{M}}[s']) \\
&= t^{\mathfrak{M}}[s']
\end{aligned}
$$
이다. $k = 0$이면 두 값은 모두 $f^{\mathfrak{M}}$, 곧 $c^{\mathfrak{M}}$이다.

닫힌 항 $t$에서는 $\operatorname{FV}(t) = \emptyset$이므로 아무 두 할당이나 $\operatorname{FV}(t)$에서 같고, 따라서 $t^{\mathfrak{M}}[s]$는 $s$에 기대지 않는다. 항의 값과 만족의 (4)에 의해 할당이 있으므로 이 공통의 값 $t^{\mathfrak{M}}$이 정해진다. 끝 문장의 두 등식은 항의 값과 만족의 (1)을 아무 할당 $s$에서 읽은 것이다. 뒤의 것에서는 $f t_1 \dots t_k$가 닫힌 항이므로 [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $t_1, \dots, t_k$도 닫힌 항이다.

**(2)** 논리식에 대한 귀납법으로, 모든 $M$-논리식 $A$가 "$\operatorname{FV}(A)$에서 같은 모든 할당 $s$, $s'$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M} \models A[s']$일 때"라는 성질을 가짐을 보인다. 만족의 조건은 항의 값과 만족의 (2)이다.

원자 논리식. $\bot$은 어느 할당도 만족시키지 않는다. $A = R t_1 \dots t_k$이면 $\operatorname{FV}(A) = \operatorname{FV}(t_1) \cup \dots \cup \operatorname{FV}(t_k)$이므로 (1)에 의해 모든 $i$에서 $t_i^{\mathfrak{M}}[s] = t_i^{\mathfrak{M}}[s']$이고, 따라서 두 기호열 $\langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle$과 $\langle t_1^{\mathfrak{M}}[s'], \dots, t_k^{\mathfrak{M}}[s'] \rangle$은 같다. 하나가 $R^{\mathfrak{M}}$에 드는 것은 정확히 다른 하나가 들 때이다. $t_1 \doteq t_2$도 같다.

$\neg B$, $(B \ast C)$. $\operatorname{FV}(\neg B) = \operatorname{FV}(B)$이고 $\operatorname{FV}((B \ast C)) = \operatorname{FV}(B) \cup \operatorname{FV}(C)$이므로 $s$와 $s'$은 $\operatorname{FV}(B)$에서도 $\operatorname{FV}(C)$에서도 같다. 귀납 가정에 의해 $B$의 만족과 $C$의 만족이 $s$와 $s'$에서 같고, 만족의 조건 (iii), (iv)는 $B$와 $C$의 만족만으로 정해진다.

$Q x B$. $\operatorname{FV}(Q x B) = \operatorname{FV}(B) - \{x\}$이다. $a \in D$라 하고 $y \in \operatorname{FV}(B)$라 하자. $y = x$이면 항의 값과 만족의 (3)(i)에 의해 $s[a/x](x) = a = s'[a/x](x)$이다. $y \ne x$이면 $y \in \operatorname{FV}(Q x B)$이므로 $s(y) = s'(y)$이고, $s[a/x](y) = s(y) = s'(y) = s'[a/x](y)$이다. 그래서 $s[a/x]$와 $s'[a/x]$는 $\operatorname{FV}(B)$에서 같고, 귀납 가정에 의해 $\mathfrak{M} \models B[s[a/x]]$인 것은 정확히 $\mathfrak{M} \models B[s'[a/x]]$일 때이다. 이것이 모든 $a \in D$에서 성립하므로 만족의 조건 (v)에 의해 $\mathfrak{M} \models (Q x B)[s]$인 것은 정확히 $\mathfrak{M} \models (Q x B)[s']$일 때이다.

**(3)** $\operatorname{FV}(A) = \emptyset$이므로 아무 두 할당 $s$, $s'$이나 $\operatorname{FV}(A)$에서 같고, (2)에 의해 $s \in \operatorname{Sat}_{\mathfrak{M}}(A)$인 것은 정확히 $s' \in \operatorname{Sat}_{\mathfrak{M}}(A)$일 때이다. 그래서 $\operatorname{Sat}_{\mathfrak{M}}(A)$에 원소가 하나라도 있으면 모든 할당이 그 원소이다. 곧 $\operatorname{Sat}_{\mathfrak{M}}(A)$는 $\emptyset$이거나 $\operatorname{Asg}(D)$이다. 항의 값과 만족의 (4)에 의해 $\operatorname{Asg}(D) \ne \emptyset$이므로, 모든 할당이 만족시키면 어떤 할당이 만족시키고, 거꾸로 어떤 할당이 만족시키면 $\operatorname{Sat}_{\mathfrak{M}}(A) \ne \emptyset$이므로 모든 할당이 만족시킨다. 끝 문장은 정의이다.

**(4)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4), (5)에 의해 $\bot$, $\top$, $\neg A$, $(A \ast B)$는 문장이고, $\leftrightarrow$는 $\land$와 $\to$의 줄임말이므로 $(A \leftrightarrow B)$도 문장이다. 아무 할당 $s$를 잡으면 (3)에 의해 문장 $C$에서 $\mathfrak{M} \models C$인 것은 정확히 $\mathfrak{M} \models C[s]$일 때이다. 이것을 항의 값과 만족의 (2)의 (i), (iii), (iv)에 넣으면 (i)–(iii)이다.

**(5)** $\forall x A$와 $\exists x A$가 문장인 것은 자유롭게 나오는 변수와 문장의 (4)이다.

(i) 두 할당 $s$, $s'$에서 $s[a/x]$와 $s'[a/x]$는 $x$에서 값이 $a$로 같고, $\operatorname{FV}(A) \subseteq \{x\}$이므로 $\operatorname{FV}(A)$에서 같다. (2)에 의해 둘의 만족이 같다.

(ii) (3)에 의해 $\mathfrak{M} \models \forall x A$인 것은 정확히 $\mathfrak{M} \models (\forall x A)[s]$일 때이고, 만족의 조건 (v)에 의해 정확히 모든 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이다. 이것이 성립한다고 하고 $s'$을 아무 할당이라 하자. 항의 값과 만족의 (3)(i)에 의해 $s[s'(x)/x]$의 $x$에서의 값은 $s'(x)$이므로 $s'$과 $s[s'(x)/x]$는 $\operatorname{FV}(A) \subseteq \{x\}$에서 같고, $\mathfrak{M} \models A[s[s'(x)/x]]$이므로 (2)에 의해 $\mathfrak{M} \models A[s']$이다. 거꾸로 모든 할당이 $A$를 만족시키면 특히 모든 $a \in D$에서 할당 $s[a/x]$가 $A$를 만족시킨다.

(iii) 같은 방법으로, $\mathfrak{M} \models \exists x A$인 것은 정확히 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이다. 그러면 할당 $s[a/x]$가 $A$를 만족시킨다. 거꾸로 할당 $s'$이 $A$를 만족시키면 $a = s'(x)$에서 $s[a/x]$와 $s'$이 $\operatorname{FV}(A)$에서 같으므로 (2)에 의해 $\mathfrak{M} \models A[s[a/x]]$이다.

**(6)** 모형의 정의는 "$\Gamma$의 모든 원소에서 참"이므로, $\emptyset$에서는 확인할 원소가 없고, $\Gamma' \subseteq \Gamma$이면 $\Gamma'$의 원소는 $\Gamma$의 원소이며, $\Gamma \cup \Gamma'$의 원소는 $\Gamma$나 $\Gamma'$의 원소이다([[subset]], [[set-operations|집합 연산]]).
:::

## 예시와 반례

:::example[닫힌 항의 값]
산술의 표준 모형 $\mathfrak{N}$([[structure-for-a-language|L-구조]]의 (4))에서 (1)에 의해
$$
\begin{aligned}
&\bigl(\dot{s}(\dot{s}(\dot{0})) \mathbin{\dot{+}} \dot{s}(\dot{0})\bigr)^{\mathfrak{N}} \\
&= (0 + 1 + 1) + (0 + 1) = 3
\end{aligned}
$$
입니다. 이 값은 어떤 할당을 써서 계산하든 같습니다. 항에 변수가 없기 때문입니다.
:::

:::example[$\mathfrak{N}$ 에서 참인 문장]
$\mathfrak{N} \models \forall x_1 \exists x_2\, x_1 \mathrel{\dot{<}} x_2$입니다. (5)(ii)에 의해 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\exists x_2\, x_1 \mathrel{\dot{<}} x_2$가 $s[n/x_1]$ 아래에서 만족됨을 보이면 되고, $x_2$의 값으로 $n + 1$을 잡으면 [[well-ordering-principle]]의 (Z8)의 $0 < 1$과 (Z7)에 의해 $n < n + 1$입니다. 또 $\mathfrak{N} \models \neg \exists x_1\, \dot{s}(x_1) \doteq \dot{0}$입니다. $n \ge 0$이면 (Z7)에 의해 $1 \le n + 1$이고 (Z8)과 (Z6)에 의해 $0 < n + 1$이므로 (Z5)에 의해 $n + 1 \ne 0$입니다. 그래서 (5)(iii)에 의해 $\mathfrak{N} \not\models \exists x_1\, \dot{s}(x_1) \doteq \dot{0}$이고, (4)(ii)에 의해 그 부정이 참입니다.
:::

:::counterexample[문장이 아닌 논리식 하나]
$A = x_1 \doteq \dot{0}$은 문장이 아닙니다. $\mathfrak{N}$에서 $s(x_1) = 0$인 할당은 $A$를 만족시키고 $s(x_1) = 1$인 할당은 $\neg A$를 만족시킵니다. 그래서 "모든 할당이 $A$를 만족시킨다"도 "모든 할당이 $\neg A$를 만족시킨다"도 성립하지 않습니다. 문장이 아닌 논리식에서는 (4)(ii)의 "정확히 하나"를 할당 전체에 대한 말로 옮길 수 없는 경우가 있고, 이 항목이 $\mathfrak{M} \models A$를 문장에만 정의하는 까닭입니다.
:::

## 확인 질문

:::check[$\operatorname{FV}(A) \subseteq \{x\}$ 이고 $\mathfrak{M} \models \forall x A$ 이면 $\mathfrak{M} \models \exists x A$ 인가?]
그렇습니다. (5)(ii)에 의해 모든 할당이 $A$를 만족시키고, 항의 값과 만족의 (4)에 의해 할당이 있으므로 어떤 할당이 $A$를 만족시킵니다. (5)(iii)에 의해 $\mathfrak{M} \models \exists x A$입니다. 정의역이 공집합이 아니라는 조건이 여기서 쓰입니다.
:::

:::check[$\operatorname{FV}(A) = \{x_1, x_2\}$ 이고 $s$, $s'$ 이 $x_1$ 에서만 다르면 만족이 같은가?]
같지 않을 수 있습니다. 두 할당은 $\operatorname{FV}(A)$에서 같지 않으므로 (2)를 쓸 수 없습니다. 예를 들어 $\mathfrak{N}$에서 $x_1 \mathrel{\dot{<}} x_2$는 $s(x_1) = 0$, $s(x_2) = 1$인 할당에서 만족되고, $x_1$의 값만 $2$로 바꾼 할당에서는 만족되지 않습니다.
:::

:::check[$\mathfrak{M} \models A$ 와 $\mathfrak{M} \models \neg A$ 가 둘 다 거짓인 문장 $A$ 가 있는가?]
없습니다. (4)(ii)에 의해 문장에서는 정확히 하나가 성립합니다. 반례 '문장이 아닌 논리식 하나'는 문장이 아닌 경우입니다.
:::
