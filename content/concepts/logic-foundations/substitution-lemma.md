---
title: 대입 보조정리
title_en: Substitution Lemma
aliases: [대입과 할당, 닫힌 항의 대입과 만족, 덮인 구조, substitution lemma, covered structure]
kind: lemma
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 닫힌 항 t 를 변수 x 에 대입한 논리식 A(t/x)를 할당 s 가 만족시키는 것은, x 의 값만 t 의 값으로 바꾼 할당이 A 를 만족시키는 것과 같다. 그래서 ∀x A 가 참이면 A(t/x)가 참이고 A(t/x)가 참이면 ∃x A 가 참이며, 값이 같은 두 닫힌 항은 서로 바꾸어 대입해도 참이 같다. 모든 원소가 닫힌 항의 값인 덮인 구조에서는 양화 문장의 참을 닫힌 항의 대입으로 판정할 수 있다.
requires: [substitution-of-closed-terms, satisfaction-depends-on-free-variables, satisfaction-in-a-structure, structure-for-a-language, free-variables-and-sentences, term-and-first-order-formula, first-order-language, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Extensionality 절, Proposition 항의 대입과 값, Proposition 논리식의 대입과 만족, 연습문제, content/first-order-logic/syntax-and-semantics/extensionality.tex:60–117; Semantic Notions 절, Proposition 닫힌 항과 양화사, 증명, 연습문제, content/first-order-logic/syntax-and-semantics/semantic-notions.tex:124–155; Covered Structures 절, Definition Covered structure, content/first-order-logic/syntax-and-semantics/covered-structures.tex:31–34; Construction of a Model 절, 설명과 Proposition 항 모형의 양화 문장, content/first-order-logic/completeness/construction-of-model.tex:100–154; 도입 장 Substitution 절의 설명, content/first-order-logic/introduction/substitution.tex:30–45; 같음 규칙의 건전성, content/first-order-logic/natural-deduction/soundness-identity.tex:23–44; Expressing Relations 절의 예, content/first-order-logic/models-theories/expressing-relations.tex:42–67"
    checked: original
    note: "출처의 Proposition ext-terms(extensionality.tex:64–68)는 항 t, t′ 와 할당 s 에서 t[t′/x]의 값이 s[Val(t′)[s]/x] 아래 t 의 값과 같다고 하고 항에 대한 귀납으로 증명한다(70–103행). 이 항목의 (1)은 t′ 가 닫힌 항인 경우이고 증명의 길도 같다. Proposition ext-formulas(105–109행)는 논리식 A, 항 t′, 할당 s 에서 M ⊨ A[t′/x][s]인 것과 M ⊨ A[s[Val(t′)[s]/x]]인 것이 같다고 하고, 증명은 'Exercise' 이다(111–113행, 115–117행의 연습문제). 출처의 진술에는 대입이 정의되는 조건(t′ 가 x 에 대해 free for)이 적혀 있지 않다. 이 항목의 (2)는 닫힌 항만 대입하므로 그 조건이 저절로 성립하는 경우이고, 증명을 적었다. 반례 '닫히지 않은 항을 넣으면'은 그 조건이 없을 때 진술이 거짓이 되는 예이다. 출처 Semantic Notions 절의 Proposition quant-terms(semantic-notions.tex:124–131)는 x 하나만 자유변수인 A(x)와 닫힌 항 t 에서 A(t) ⊨ ∃x A(x), ∀x A(x) ⊨ A(t)를 진술하고, 133–151행의 증명은 s(x) = Val(t) 인 할당을 잡아 ext-formulas 와 sat-quant 로 보인다. 이 항목의 (4)는 같은 내용을 한 구조 안의 참으로 적은 것이고 증명의 길도 같다. 153–155행의 연습문제는 그 증명을 마저 쓰라고 한다. (5)의 값이 같은 닫힌 항을 바꾸는 것은 출처가 같음 제거 규칙의 건전성 증명 안에서(soundness-identity.tex:38–44) ext-formulas 를 두 번 써서 보이는 것을 진술로 올린 것이다. (6)의 덮인 구조(covered structure)는 출처 covered-structures.tex:31–34 의 정의와 같다. 출처의 Proposition quant-termmodel(construction-of-model.tex:116–125, 증명 127–154)은 항 모형에서 ∃x A(x)와 ∀x A(x)의 참을 닫힌 항의 대입으로 판정하고 증명의 길은 이 항목의 (6)과 같으며, 이 항목은 그것을 덮인 구조 전체로 넓혀 진술한다. 100–114행의 설명은 덮이지 않은 구조에서는 모든 대입 예가 참이어도 ∀x A(x)가 참이 아닐 수 있다고 적고, 반례 '이름 없는 원소'는 그런 구조 하나를 직접 적은 것이다. 예들이 쓰는 논리식 ∃x_2 (x_2 + x_2) = x_1 은 출처 expressing-relations.tex:42–67 의 '𝔑 에서 관계를 표현하는 논리식'(∃v_3 (v_1 + v_3′) = v_2 같은 것)과 같은 종류이다. 반례 '닫히지 않은 항을 넣으면'은 출처 substitution.tex:100–113 이 ∃y x < y 에 y 를 넣으면 y 가 사로잡힌다고 적는 것과 같은 현상을 만족으로 본 것이다. 출처의 도입 장 Substitution 절(introduction/substitution.tex:37–45)은 ∀x A(x) 가 A(t) 를 함의한다는 것이, t 가 가리키는 원소를 m 이라 할 때 M ⊨ A(t)[s] 와 M ⊨ A(x)[s[m/x]] 가 같다는 사실에 기댄다고 적는데, 이 항목의 (2)는 닫힌 항에 대한 그 사실이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
닫힌 $M$-항, $M$-논리식, $\mathrm{CTrm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $u(t/x)$, $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 구조와 그 표기는 [[structure-for-a-language|L-구조]]의 것이고, 할당, $s[a/x]$, $u^{\mathfrak{M}}[s]$, $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, 닫힌 항의 값 $t^{\mathfrak{M}}$과 문장의 참 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M} = (D, I)$는 $M$-구조, $t$, $t'$은 닫힌 $M$-항, $x$는 변수, $s$는 $D$ 위의 할당, $u$는 $M$-항, $A$는 $M$-논리식이다.

1. (항) $u(t/x)^{\mathfrak{M}}[s] = u^{\mathfrak{M}}[s[t^{\mathfrak{M}}/x]]$이다.
2. (논리식) $\mathfrak{M} \models A(t/x)[s]$인 것은 정확히 $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$일 때이다. 특히 $M$이 매개 상수 $\mathfrak{a}$를 원소로 가지면 $\mathfrak{M} \models A(\mathfrak{a}/x)[s]$인 것은 정확히 $\mathfrak{M} \models A[s[\mathfrak{a}^{\mathfrak{M}}/x]]$일 때이다.
3. (문장이 되는 대입) $\operatorname{FV}(A) \subseteq \{x\}$이면 $A(t/x)$는 $M$-문장이고, $\mathfrak{M} \models A(t/x)$인 것은 정확히 $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$일 때이며, 정확히 $s'(x) = t^{\mathfrak{M}}$인 어떤 할당 $s'$이 $A$를 만족시킬 때이다.
4. (양화 문장과 대입) $\forall x A$가 $M$-문장이고 $\mathfrak{M} \models \forall x A$이면 $\mathfrak{M} \models A(t/x)$이다. $\exists x A$가 $M$-문장이고 $\mathfrak{M} \models A(t/x)$이면 $\mathfrak{M} \models \exists x A$이다.
5. (값이 같은 닫힌 항) $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$이면, $\mathfrak{M} \models A(t/x)[s]$인 것은 정확히 $\mathfrak{M} \models A(t'/x)[s]$일 때이다. 그래서 $\operatorname{FV}(A) \subseteq \{x\}$이면 $\mathfrak{M} \models A(t/x)$인 것은 정확히 $\mathfrak{M} \models A(t'/x)$일 때이다.
6. (덮인 구조) $D$의 모든 원소가 어떤 닫힌 $M$-항의 값일 때 $\mathfrak{M}$을 **덮인 구조**(covered structure)라 한다. $\mathfrak{M}$이 덮인 구조이고 $\operatorname{FV}(A) \subseteq \{x\}$라 하자. 그러면 $\mathfrak{M} \models \forall x A$인 것은 정확히 모든 닫힌 $M$-항 $t$에서 $\mathfrak{M} \models A(t/x)$일 때이고, $\mathfrak{M} \models \exists x A$인 것은 정확히 어떤 닫힌 $M$-항 $t$에서 $\mathfrak{M} \models A(t/x)$일 때이다.
:::

:::english
Let $\mathfrak{M} = (D, I)$ be an $M$-structure, $t$, $t'$ closed $M$-terms, $x$ a variable and $s$ an assignment.

1. $u(t/x)^{\mathfrak{M}}[s] = u^{\mathfrak{M}}[s[t^{\mathfrak{M}}/x]]$ for every $M$-term $u$.
2. $\mathfrak{M} \models A(t/x)[s]$ iff $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$; in particular $\mathfrak{M} \models A(\mathfrak{a}/x)[s]$ iff $\mathfrak{M} \models A[s[\mathfrak{a}^{\mathfrak{M}}/x]]$ for a parameter $\mathfrak{a} \in M$.
3. If $\operatorname{FV}(A) \subseteq \{x\}$, then $A(t/x)$ is a sentence, and $\mathfrak{M} \models A(t/x)$ iff $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$ iff some assignment $s'$ with $s'(x) = t^{\mathfrak{M}}$ satisfies $A$.
4. If $\forall x A$ is a sentence true in $\mathfrak{M}$, then $\mathfrak{M} \models A(t/x)$; if $\exists x A$ is a sentence and $\mathfrak{M} \models A(t/x)$, then $\mathfrak{M} \models \exists x A$.
5. If $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$, then $\mathfrak{M} \models A(t/x)[s]$ iff $\mathfrak{M} \models A(t'/x)[s]$.
6. $\mathfrak{M}$ is **covered** if every element of $D$ is the value of a closed $M$-term. If $\mathfrak{M}$ is covered and $\operatorname{FV}(A) \subseteq \{x\}$, then $\mathfrak{M} \models \forall x A$ iff $\mathfrak{M} \models A(t/x)$ for every closed $M$-term $t$, and $\mathfrak{M} \models \exists x A$ iff $\mathfrak{M} \models A(t/x)$ for some closed $M$-term $t$.
:::

## 증명

:::idea
"$x$ 자리에 이름 $t$를 써 넣은 문장"과 "$x$가 $t$가 가리키는 원소를 가리키게 한 할당"이 같은 일을 한다는 것입니다. 항과 논리식의 짜임새를 따라 귀납법으로 보입니다. 어려운 곳은 양화사입니다. $Q y B$($y \ne x$)에서는 $y$의 값을 바꾸는 것과 $x$의 값을 바꾸는 것의 순서를 바꿀 수 있다는 것과, $t$에 변수가 없어 $t$의 값이 $y$의 값에 기대지 않는다는 것을 씁니다. $Q x B$에서는 대입이 아무것도 바꾸지 않고, $x$가 자유변수가 아니므로 $x$의 값을 바꾼 할당도 같은 결과를 냅니다.
:::

:::hint
- (2)는 "모든 할당 $s$에서 동치"라는 성질에 대한 논리식의 귀납법으로 보입니다. 양화의 경우에 귀납 가정을 $s[a/y]$에 씁니다.
- $Q y B$($y \ne x$)의 경우에 [[satisfaction-in-a-structure|항의 값과 만족]]의 (3)(iii)이 필요합니다.
- (6)의 "모든 닫힌 항에서 참이면 $\forall x A$가 참" 방향에서, 원소 $a$마다 $a = t^{\mathfrak{M}}$인 $t$가 있다는 가정이 쓰입니다.
:::

:::proof
아래에서 $a_0 = t^{\mathfrak{M}}$으로 쓰고 $s_0 = s[a_0/x]$로 쓴다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 닫힌 항의 값은 할당에 기대지 않으므로, 모든 할당 $s'$에서 $t^{\mathfrak{M}}[s'] = a_0$이다.

**(1)** 항에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 항의 대입의 등식과 [[satisfaction-in-a-structure|항의 값과 만족]]의 (1), (3)(i)을 쓴다. $u = \langle x \rangle$이면 $u(t/x) = t$이므로 왼쪽은 $t^{\mathfrak{M}}[s] = a_0$이고, 오른쪽은 $s_0(x) = a_0$이다. $u = \langle y \rangle$($y \ne x$)이면 $u(t/x) = \langle y \rangle$이므로 왼쪽은 $s(y)$이고, 오른쪽은 $s_0(y) = s(y)$이다. $u = f u_1 \dots u_k$이고 $k \ge 1$이면 $u(t/x) = f\, u_1(t/x) \dots u_k(t/x)$이고 귀납 가정에 의해
$$
\begin{aligned}
&u(t/x)^{\mathfrak{M}}[s] \\
&= f^{\mathfrak{M}}(u_1(t/x)^{\mathfrak{M}}[s], \dots) \\
&= f^{\mathfrak{M}}(u_1^{\mathfrak{M}}[s_0], \dots, u_k^{\mathfrak{M}}[s_0]) \\
&= u^{\mathfrak{M}}[s_0]
\end{aligned}
$$
이다. $k = 0$이면 $u = \langle c \rangle$은 닫힌 항이므로 닫힌 항의 대입의 (1)에 의해 $u(t/x) = u$이고, 두 값은 모두 $c^{\mathfrak{M}}$이다.

**(2)** 논리식에 대한 귀납법으로, 모든 $M$-논리식 $A$가 "모든 할당 $s$에서 $\mathfrak{M} \models A(t/x)[s]$인 것은 정확히 $\mathfrak{M} \models A[s[a_0/x]]$일 때"라는 성질을 가짐을 보인다. 대입의 등식은 닫힌 항의 대입의 것이고, 만족의 조건은 항의 값과 만족의 (2)이다.

원자 논리식. $\bot(t/x) = \bot$이고 $\bot$은 어느 할당도 만족시키지 않는다. $A = R u_1 \dots u_k$이면 $A(t/x) = R\, u_1(t/x) \dots u_k(t/x)$이고, (1)에 의해 모든 $i$에서 $u_i(t/x)^{\mathfrak{M}}[s] = u_i^{\mathfrak{M}}[s_0]$이므로 두 기호열
$$
\begin{aligned}
&\langle u_1(t/x)^{\mathfrak{M}}[s], \dots, u_k(t/x)^{\mathfrak{M}}[s] \rangle, \\
&\langle u_1^{\mathfrak{M}}[s_0], \dots, u_k^{\mathfrak{M}}[s_0] \rangle
\end{aligned}
$$
이 같다. 하나가 $R^{\mathfrak{M}}$에 드는 것은 정확히 다른 하나가 들 때이다. $u_1 \doteq u_2$도 같다.

$\neg B$, $(B \ast C)$. $(\neg B)(t/x) = \neg\, B(t/x)$이므로, 귀납 가정에 의해 $s$가 $B(t/x)$를 만족시키는 것과 $s_0$이 $B$를 만족시키는 것이 같고, 만족의 조건 (iii)에 의해 $\neg$에서도 같다. $(B \ast C)(t/x) = (B(t/x) \ast C(t/x))$이고 조건 (iv)도 같다.

$Q y B$, $y \ne x$. $(Q y B)(t/x) = Q y\, B(t/x)$이다. $b \in D$라 하자. 귀납 가정을 할당 $s[b/y]$에 쓰면, $\mathfrak{M} \models B(t/x)[s[b/y]]$인 것은 정확히 $\mathfrak{M} \models B[s[b/y][a_0/x]]$일 때이다. 항의 값과 만족의 (3)(iii)에 의해 $x \ne y$이므로
$$
s[b/y][a_0/x] = s_0[b/y]
$$
이다. 그래서 모든 $b \in D$에서 "$s[b/y]$가 $B(t/x)$를 만족시킨다"와 "$s_0[b/y]$가 $B$를 만족시킨다"가 같고, 만족의 조건 (v)에 의해 $\mathfrak{M} \models (Q y\, B(t/x))[s]$인 것은 정확히 $\mathfrak{M} \models (Q y B)[s_0]$일 때이다.

$Q x B$. $(Q x B)(t/x) = Q x B$이므로 $\mathfrak{M} \models (Q x B)[s]$인 것이 정확히 $\mathfrak{M} \models (Q x B)[s_0]$일 때임을 보이면 된다. $s$와 $s_0$은 $x$가 아닌 모든 변수에서 같고, [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (3)에 의해 $x \notin \operatorname{FV}(Q x B)$이므로 둘은 $\operatorname{FV}(Q x B)$에서 같다. 만족은 자유변수의 값으로 정해진다의 (2)에 의해 둘의 만족이 같다.

$\mathfrak{a}$에 관한 문장은 $A(\mathfrak{a}/x) = A(\langle \mathfrak{a} \rangle/x)$이고, 만족은 자유변수의 값으로 정해진다의 (1)에 의해 $\langle \mathfrak{a} \rangle^{\mathfrak{M}} = \mathfrak{a}^{\mathfrak{M}}$이므로 앞의 경우이다.

**(3)** 닫힌 항의 대입의 (3)에 의해 $A(t/x)$는 문장이다. 만족은 자유변수의 값으로 정해진다의 (3)에 의해 $\mathfrak{M} \models A(t/x)$인 것은 정확히 $\mathfrak{M} \models A(t/x)[s]$일 때이고, (2)에 의해 정확히 $\mathfrak{M} \models A[s_0]$일 때이다. $s'(x) = a_0$인 할당 $s'$은 $s_0$과 $x$에서 같으므로 $\operatorname{FV}(A) \subseteq \{x\}$에서 같고, 만족은 자유변수의 값으로 정해진다의 (2)에 의해 $s'$과 $s_0$의 만족이 같다. $s_0$ 자신이 그런 $s'$이므로 셋째 조건도 같다.

**(4)** 자유롭게 나오는 변수와 문장의 (4)에 의해 $Q x A$가 문장이면 $\operatorname{FV}(A) \subseteq \{x\}$이다. $\mathfrak{M} \models \forall x A$이면 만족은 자유변수의 값으로 정해진다의 (5)(ii)에 의해 $\mathfrak{M} \models A[s[a_0/x]]$이고, (3)에 의해 $\mathfrak{M} \models A(t/x)$이다. $\mathfrak{M} \models A(t/x)$이면 (3)에 의해 $\mathfrak{M} \models A[s[a_0/x]]$이므로, 만족은 자유변수의 값으로 정해진다의 (5)(iii)에서 $a = a_0$으로 두어 $\mathfrak{M} \models \exists x A$이다.

**(5)** (2)에 의해 두 조건은 각각 $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$, $\mathfrak{M} \models A[s[t'^{\mathfrak{M}}/x]]$와 같고, $t^{\mathfrak{M}} = t'^{\mathfrak{M}}$이므로 두 할당은 같다. 둘째 문장은 (3)으로 같은 것을 읽은 것이다.

**(6)** $\forall x A$와 $\exists x A$는 자유롭게 나오는 변수와 문장의 (4)에 의해 문장이다. $\mathfrak{M} \models \forall x A$이면 (4)에 의해 모든 닫힌 항 $t$에서 $\mathfrak{M} \models A(t/x)$이다. 거꾸로 모든 닫힌 항 $t$에서 $\mathfrak{M} \models A(t/x)$라 하자. $a \in D$이면 덮인 구조의 정의에 의해 $a = t^{\mathfrak{M}}$인 닫힌 항 $t$가 있고, (3)에 의해 $\mathfrak{M} \models A[s[a/x]]$이다. 이것이 모든 $a \in D$에서 성립하므로 만족은 자유변수의 값으로 정해진다의 (5)(ii)에 의해 $\mathfrak{M} \models \forall x A$이다. $\mathfrak{M} \models \exists x A$이면 같은 (5)(iii)에 의해 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$이고, $a = t^{\mathfrak{M}}$인 닫힌 항 $t$를 잡으면 (3)에 의해 $\mathfrak{M} \models A(t/x)$이다. 거꾸로는 (4)이다.
:::

## 예시와 반례

아래에서 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 산술의 표준 모형이고, $A = \exists x_2\, (x_2 \mathbin{\dot{+}} x_2) \doteq x_1$이라 합니다. $\operatorname{FV}(A) = \{x_1\}$이고, 할당 $s$가 $A$를 만족시키는 것은 정확히 $m + m = s(x_1)$인 $m \in \mathbb{Z}_{\ge 0}$이 있을 때입니다.

:::example[닫힌 항을 넣은 문장의 참]
$A(\dot{s}(\dot{s}(\dot{0}))/x_1) = \exists x_2\, (x_2 \mathbin{\dot{+}} x_2) \doteq \dot{s}(\dot{s}(\dot{0}))$는 (3)에 의해 문장이고, $\dot{s}(\dot{s}(\dot{0}))^{\mathfrak{N}} = 2$이므로 (3)에 의해 $\mathfrak{N}$에서 참인 것은 정확히 $x_1$의 값이 $2$인 할당이 $A$를 만족시킬 때입니다. $1 + 1 = 2$이므로 참입니다. $A(\dot{s}(\dot{0})/x_1)$은 거짓입니다. $m + m = 1$인 $m \in \mathbb{Z}_{\ge 0}$은 없기 때문입니다([[well-ordering-principle]]의 (Z5)에 의해 $m = 0$이거나 $m > 0$이고, $m = 0$이면 $m + m = 0$이며, $m > 0$이면 [[prime-number]]의 (Z1)에 의해 $m \ge 1$이므로 (Z7)과 (Z6)에 의해 $m + m \ge 1 + 1 = 2$입니다).
:::

:::example[매개 상수의 대입]
정의역이 $\mathbb{Z}_{\ge 0}$이고 $L_A$의 기호를 $\mathfrak{N}$과 같이 해석하며, 매개 상수 $\mathfrak{a}_n$마다 $\mathfrak{a}_n^{\mathfrak{M}} = n$인 $L_A(\mathfrak{a})$-구조를 $\mathfrak{M}$이라 합시다([[structure-for-a-language|L-구조]]의 (1)에 의해 매개 상수의 해석은 원소 하나를 정하는 것으로 충분합니다). $\mathfrak{a}_2^{\mathfrak{M}} = 2 = \dot{s}(\dot{s}(\dot{0}))^{\mathfrak{M}}$이므로 (5)에 의해 $\mathfrak{M} \models A(\mathfrak{a}_2/x_1)$인 것은 정확히 $\mathfrak{M} \models A(\dot{s}(\dot{s}(\dot{0}))/x_1)$일 때이고, 둘 다 참입니다.
:::

:::counterexample[닫히지 않은 항을 넣으면]
(2)의 등식은 닫힌 항이 아닌 항에서는 성립하지 않을 수 있습니다. $A$의 $x_1$을 기호열 $\langle x_2 \rangle$으로 바꾼 기호열 $\exists x_2\, (x_2 \mathbin{\dot{+}} x_2) \doteq x_2$는 $\mathfrak{N}$에서 모든 할당이 만족시킵니다($0 + 0 = 0$). 그러나 $s(x_2) = 1$인 할당 $s$에서 $s[s(x_2)/x_1]$은 $x_1$의 값이 $1$이어서 $A$를 만족시키지 않습니다. 넣은 $x_2$가 $\exists x_2$에 묶여 뜻이 바뀐 것입니다. 이 사이트는 닫힌 항만 대입하므로 이런 일이 없습니다.
:::

:::counterexample[이름 없는 원소]
(6)의 덮인 구조라는 가정은 빼면 안 됩니다. 상수 기호 $c = f^0_1$ 하나의 어휘 $\{c\}$에서 정의역 $\{1, 2\}$, $c^{\mathfrak{M}} = 1$인 구조 $\mathfrak{M}$과 $A = x_1 \doteq c$를 생각합시다. [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 닫힌 항은 $\langle c \rangle$뿐이고, $\mathfrak{M} \models c \doteq c$입니다. 그러나 $x_1$의 값이 $2$인 할당은 $A$를 만족시키지 않으므로 $\mathfrak{M} \not\models \forall x_1\, x_1 \doteq c$입니다. 원소 $2$는 어떤 닫힌 항의 값도 아니어서 $\mathfrak{M}$은 덮인 구조가 아닙니다.
:::

## 확인 질문

:::check[$\mathfrak{M} \models A(t/x)[s]$ 인지는 $s(x)$ 에 기대는가?]
기대지 않습니다. (2)에 의해 그것은 $\mathfrak{M} \models A[s[t^{\mathfrak{M}}/x]]$와 같고, 할당 $s[t^{\mathfrak{M}}/x]$는 $s(x)$를 쓰지 않습니다($x$에서의 값이 $t^{\mathfrak{M}}$입니다).
:::

:::check[$A$ 가 문장이면 (2) 는 무엇을 말하는가?]
닫힌 항의 대입의 (4)에 의해 $A(t/x) = A$이므로, (2)는 $s$와 $s[t^{\mathfrak{M}}/x]$가 문장 $A$를 똑같이 만족시킨다는 것입니다. 만족은 자유변수의 값으로 정해진다의 (3)과 같은 말입니다.
:::

:::check[$\mathfrak{N}$ 에서 $A(\dot{0}/x_1)$ 은 참인가?]
참입니다. $\dot{0}^{\mathfrak{N}} = 0$이고 $0 + 0 = 0$이므로 $x_1$의 값이 $0$인 할당이 $A$를 만족시키고, (3)에 의해 $\mathfrak{N} \models A(\dot{0}/x_1)$입니다.
:::
