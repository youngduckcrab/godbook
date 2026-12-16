---
title: 구조의 축소와 확장
title_en: Reducts and Expansions of Structures
aliases: [구조의 축소, 구조의 확장, 나오는 기호만 만족에 영향을 준다, reduct, expansion of a structure, extensionality]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 어휘 M ⊆ M′ 에서 M′-구조의 해석을 M 으로 제한한 M-구조를 축소라 하고, 축소가 주어진 구조인 M′-구조를 그 확장이라 한다. 축소와 확장은 M-항의 값과 M-논리식의 만족을 바꾸지 않고, 그래서 논리식의 만족은 그 안에 나오는 기호의 해석에만 기대며, 모든 구조는 더 큰 어휘로 확장되고, 상수 하나의 해석만 바꾼 구조에서 그 상수가 나오지 않는 문장의 참은 그대로이다.
requires: [structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, free-variables-and-sentences, first-order-language, term-and-first-order-formula, string-of-symbols, adding-or-removing-an-element, recursion-theorem, function, set-operations, subset]
sources:
  - ref: open-logic-project-text
    loc: "Reducts and Expansions 절, 설명, Definition 축소와 확장, Proposition 축소와 문장의 만족, 연습문제, 관계 기호 하나를 더한 확장의 표기, content/model-theory/basics/reducts-and-expansions.tex:12–65; Extensionality 절, 설명, Proposition Extensionality, Corollary Extensionality for sentences, 연습문제, content/first-order-logic/syntax-and-semantics/extensionality.tex:13–59; 건전성 증명의 ∀I 경우, content/first-order-logic/natural-deduction/soundness.tex:175–203"
    checked: original
    note: "출처의 Definition reduct(reducts-and-expansions.tex:24–39)는 L ⊆ L′ 일 때 L-구조 M 과 L′-구조 M′ 이 같은 정의역을 갖고 L 의 상수·함수 기호·술어의 해석이 같으면 M 을 M′ 의 축소, M′ 을 M 의 확장이라 한다. 이 항목은 같은 정의를 어휘에 대해 쓰고, 축소를 해석의 제한 I′|_M 으로 정해 하나로 정해지는 구조 𝔐′|_M 으로 적는다. 출처의 Proposition prop:reduct(41–53)는 축소와 확장에서 L-문장의 만족이 같다는 것이고 증명은 'Exercise'이며 바로 아래 연습문제(55–57)가 그것을 증명하라고 한다. 이 항목의 (2)는 이것을 항의 값과 할당 아래의 만족으로 넓힌 것이다. 출처의 Proposition Extensionality(extensionality.tex:28–37)는 같은 정의역의 두 구조가 논리식 A 에 나오는 상수·관계 기호·함수 기호의 해석에서 같으면 할당 s 아래의 만족이 같다는 것이고, 증명(39–44)은 항에 대한 귀납과 논리식에 대한 귀납을 하라는 두 문장이며 연습문제(46–49)가 그것을 자세히 쓰라고 한다. Corollary(51–59)는 문장판이다. 이 항목의 (3)이 이 둘이고, 증명은 귀납을 다시 하지 않고 A 에 나오는 기호로 이루어진 어휘로 두 구조를 축소해 (2)를 두 번 쓴다. 출처 12–22행의 설명은 L-구조에 추가 기호의 해석을 더해 언제나 확장할 수 있다고 말한다. 이 항목의 (4)는 그 확장을 정의역의 원소 하나 a 로 만든다. 출처 59–65행은 술어 P 하나를 더해 해석 R 을 준 확장을 매크로 \\Expan{M}{R}, 곧 (M, R) 로 적는데, 이 항목은 그 기호를 두지 않는다. 상수 하나의 해석만 바꾼 구조 (5)와 같은 구성은 출처의 건전성 증명의 ∀I 경우(natural-deduction/soundness.tex:175–203)에서 'Let M′ be like M except that a^{M′} = s(x)'(191–192행)로 쓰이고, 그 다음 문장이 a 가 나오지 않으므로 M′ 이 Γ 를 만족한다고 이 항목의 (5)(iii)과 같은 논법을 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 관계 기호, 매개 상수, 언어 $L$과 $L(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이고, $M$-항, 닫힌 항, $M$-논리식과 $\mathrm{Trm}_M$, $\mathrm{Frm}_M$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, "나온다"는 [[string-of-symbols|기호열]]의 것이다. 구조, 정의역, 해석과 그 표기는 [[structure-for-a-language|L-구조]]의 것이고, 할당, $\operatorname{Asg}(D)$, 항의 값 $t^{\mathfrak{M}}[s]$, $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, 닫힌 항의 값 $t^{\mathfrak{M}}$, 문장의 참 $\mathfrak{M} \models A$, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 함수의 제한 $f|_X$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다. 아래에서 $M$, $M'$, $M''$은 어휘이다.

**축소와 확장.** $M \subseteq M'$이고 $\mathfrak{M}' = (D, I')$이 $M'$-구조일 때, $M$-구조 $(D, I'|_M)$을 $\mathfrak{M}'$의 $M$으로의 **축소**(reduct)라 하고 $\mathfrak{M}'|_M$으로 쓴다. $M$-구조 $\mathfrak{M}$에 대해 $\mathfrak{M}'|_M = \mathfrak{M}$인 $M'$-구조 $\mathfrak{M}'$을 $\mathfrak{M}$의 $M'$으로의 **확장**(expansion)이라 한다. 이 "확장"은 구조에 해석을 더하는 것이고, 체의 확장이나 언어 $L$에 매개 상수를 더한 $L(\mathfrak{a})$와 다른 말이다.

**상수 하나의 해석 바꾸기.** $\mathfrak{M} = (D, I)$가 $M$-구조이고 $c$가 $M$의 $0$자리 항 기호(상수 기호이거나 매개 상수)이며 $b \in D$일 때, 정의역의 원소 $\sigma \in M$에서 $\sigma \ne c$이면 값이 $I(\sigma)$이고 $c$에서 값이 $\{(\varepsilon, b)\}$인 함수를 $I_{c, b}$로 쓰고, $M$-구조 $(D, I_{c, b})$를 $\mathfrak{M}[b/c]$로 쓴다.

다음이 성립한다.

1. (축소의 성질) $M \subseteq M'$이고 $\mathfrak{M}' = (D, I')$이 $M'$-구조이면 $\mathfrak{M}'|_M$은 정의역이 $D$인 $M$-구조이고, $M$의 모든 원소 $\sigma$에서 $\mathfrak{M}'|_M$의 해석의 값은 $I'(\sigma)$이다. $M$-구조 $\mathfrak{M} = (D_0, I)$에 대해 $\mathfrak{M}'$이 $\mathfrak{M}$의 확장인 것은 정확히 $D_0 = D$이고 $M$의 모든 원소 $\sigma$에서 $I(\sigma) = I'(\sigma)$일 때이다. 또 $\mathfrak{M}'|_{M'} = \mathfrak{M}'$이고, $M \subseteq M' \subseteq M''$이고 $\mathfrak{M}''$이 $M''$-구조이면 $(\mathfrak{M}''|_{M'})|_M = \mathfrak{M}''|_M$이다.
2. (값과 만족은 그대로) $M \subseteq M'$이고 $\mathfrak{M}'$이 정의역이 $D$인 $M'$-구조이며 $\mathfrak{M} = \mathfrak{M}'|_M$이라 하자. 그러면 $D$ 위의 모든 할당 $s$에서 다음이 성립한다.
   - (i) 모든 $M$-항 $t$에서 $t^{\mathfrak{M}}[s] = t^{\mathfrak{M}'}[s]$이고, 닫힌 $M$-항 $t$에서 $t^{\mathfrak{M}} = t^{\mathfrak{M}'}$이다.
   - (ii) 모든 $M$-논리식 $A$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[s]$일 때이다.
   - (iii) 모든 $M$-문장 $A$에서 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M}' \models A$일 때이고, $M$-문장의 집합 $\Gamma$에서 $\mathfrak{M} \models \Gamma$인 것은 정확히 $\mathfrak{M}' \models \Gamma$일 때이다.

   특히 언어 $L$과 $L(\mathfrak{a})$-구조 $\mathfrak{M}'$에서 $L$-문장의 참은 $\mathfrak{M}'$과 $\mathfrak{M}'|_L$에서 같다.
3. (나오는 기호만 본다) $\mathfrak{M}_1 = (D, I_1)$과 $\mathfrak{M}_2 = (D, I_2)$가 정의역이 같은 $M$-구조라 하자.
   - (i) $M$-논리식 $A$에 나오는 $M$의 모든 원소 $\sigma$에서 $I_1(\sigma) = I_2(\sigma)$이면, $D$ 위의 모든 할당 $s$에서 $\mathfrak{M}_1 \models A[s]$인 것은 정확히 $\mathfrak{M}_2 \models A[s]$일 때이다. 특히 $A$가 문장이면 $\mathfrak{M}_1 \models A$인 것은 정확히 $\mathfrak{M}_2 \models A$일 때이다. $M$-항 $t$에 나오는 $M$의 모든 원소에서 $I_1$과 $I_2$가 같으면 $t^{\mathfrak{M}_1}[s] = t^{\mathfrak{M}_2}[s]$이다.
   - (ii) $\Gamma$가 $M$-문장의 집합이고, $\Gamma$의 어떤 원소에 나오는 $M$의 모든 원소 $\sigma$에서 $I_1(\sigma) = I_2(\sigma)$이면, $\mathfrak{M}_1 \models \Gamma$인 것은 정확히 $\mathfrak{M}_2 \models \Gamma$일 때이다.
4. (확장은 있다) $M \subseteq M'$이고 $\mathfrak{M} = (D, I)$가 $M$-구조이며 $a \in D$라 하자. 그러면 $\mathfrak{M}$의 $M'$으로의 확장 $\mathfrak{M}'$으로서 $M' - M$의 모든 $k$자리 항 기호 $f$에서 $f$의 해석이 모든 값이 $a$인 함수 $D^{\{1, \dots, k\}} \times \{a\}$이고, $M' - M$의 모든 관계 기호의 해석이 $\emptyset$인 것이 있다. 특히 언어 $L$의 모든 $L$-구조는 매개 상수를 모두 $a$로 해석하는 $L(\mathfrak{a})$-구조로 확장되고, 공집합이 아닌 모든 집합 $D$와 모든 어휘 $M$에 대해 정의역이 $D$인 $M$-구조가 있다.
5. (상수 하나의 해석 바꾸기) $\mathfrak{M} = (D, I)$가 $M$-구조이고 $c$가 $M$의 $0$자리 항 기호이며 $b \in D$라 하자.
   - (i) $\mathfrak{M}[b/c]$는 정의역이 $D$인 $M$-구조이고, $c^{\mathfrak{M}[b/c]} = b$이며, $c$가 아닌 $M$의 원소 $\sigma$에서 $\mathfrak{M}[b/c]$의 해석의 값은 $I(\sigma)$이다. $\mathfrak{M}[c^{\mathfrak{M}}/c] = \mathfrak{M}$이다.
   - (ii) $c$가 $M$-논리식 $A$에 나오지 않으면, $D$ 위의 모든 할당 $s$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}[b/c] \models A[s]$일 때이다.
   - (iii) $\Gamma$가 $M$-문장의 집합이고 $c$가 $\Gamma$의 어느 원소에도 나오지 않으면, $\mathfrak{M} \models \Gamma$인 것은 정확히 $\mathfrak{M}[b/c] \models \Gamma$일 때이다.
:::

:::english
Let $M \subseteq M'$ be vocabularies. The **reduct** of an $M'$-structure $\mathfrak{M}' = (D, I')$ to $M$ is $\mathfrak{M}'|_M = (D, I'|_M)$, and $\mathfrak{M}'$ is an **expansion** of an $M$-structure $\mathfrak{M}$ if $\mathfrak{M}'|_M = \mathfrak{M}$. For a $0$-place term symbol $c$ of $M$ and $b \in D$, $\mathfrak{M}[b/c]$ is the structure that differs from $\mathfrak{M}$ only in interpreting $c$ as $b$.

1. $\mathfrak{M}'|_M$ is an $M$-structure with the same domain; $\mathfrak{M}'$ is an expansion of $(D_0, I)$ iff $D_0 = D$ and $I(\sigma) = I'(\sigma)$ for all $\sigma \in M$; reducts compose.
2. Reducts preserve values of $M$-terms, satisfaction of $M$-formulas under every assignment, and truth of $M$-sentences and sets of them.
3. Two structures with the same domain that agree on the symbols occurring in $A$ (or in some member of $\Gamma$) agree on the satisfaction of $A$ (on being a model of $\Gamma$).
4. Every $M$-structure has an expansion to $M'$; in particular every non-empty set is the domain of an $M$-structure.
5. $\mathfrak{M}[b/c]$ interprets $c$ as $b$ and agrees with $\mathfrak{M}$ on every formula and every set of sentences in which $c$ does not occur.
:::

## 직관

논리식 $A$의 만족을 정할 때 구조에서 쓰는 것은 정의역과, $A$를 만드는 동안 실제로 만나는 기호의 해석뿐입니다. 항의 값은 항에 나오는 함수 기호의 해석으로 계산되고, 원자 논리식은 그 안의 관계 기호의 해석을 보며, 연결사와 양화사는 정의역과 할당만 씁니다. 그래서 어휘를 넓혀 해석을 더하거나(확장), 쓰지 않는 기호의 해석을 버리거나(축소), 나오지 않는 기호의 해석을 바꾸어도 만족은 그대로입니다. (2)가 앞의 두 경우이고, (3)과 (5)가 마지막 경우입니다.

(3)을 따로 귀납법으로 증명하지 않아도 됩니다. $A$에 나오는 기호만 모은 어휘 $M_A$를 생각하면 $A$는 $M_A$-논리식이고, 두 구조를 $M_A$로 축소하면 같은 구조가 되므로 (2)를 두 번 쓰면 됩니다.

(4)의 확장은 정의역의 원소 하나 $a$로 만듭니다. 새 함수 기호는 모두 상수함수 $a$로, 새 관계 기호는 모두 공집합으로 해석합니다. 정의역이 공집합이 아니므로 $a$가 있고, 원소를 하나 잡는 일만 하므로 선택이 필요 없습니다. 이 확장은 여럿 가운데 하나일 뿐이고, (2)에 의해 어느 확장을 잡아도 $M$-논리식의 만족은 원래 구조와 같습니다.

(5)는 "아무 원소나 잡자"는 논법을 문장의 참으로 옮길 때 쓰입니다. 매개 상수 $\mathfrak{a}$가 가정에 나오지 않으면 그 해석을 아무 원소로나 바꿔도 가정은 그대로 참이므로, "$\mathfrak{a}$에 대해 성립하는 것은 모든 원소에 대해 성립한다"고 말할 수 있습니다.

## 성질의 증명

:::proof
**(1)** 원소 하나를 더하거나 빼기의 함수의 제한에 의해 $I'|_M$은 $M$에서 정의된 함수이고 $\sigma \in M$에서 값이 $I'(\sigma)$이다. $M$의 $k$자리 항 기호와 관계 기호는 $M'$의 것이기도 하므로, 그 값은 $M'$-구조 $\mathfrak{M}'$의 해석의 조건을 그대로 만족한다. 그래서 $(D, I'|_M)$은 $M$-구조이다. [[structure-for-a-language|L-구조]]의 (2)에 의해 $\mathfrak{M}'|_M = (D_0, I)$인 것은 정확히 $D_0 = D$이고 모든 $\sigma \in M$에서 $I(\sigma) = I'|_M(\sigma) = I'(\sigma)$일 때이다. $I'|_{M'}$과 $I'$은 정의역이 $M'$이고 값이 모두 같으므로 [[function]]에 의해 같은 함수이고, $(I''|_{M'})|_M$과 $I''|_M$도 정의역이 $M$이고 값이 모두 $I''(\sigma)$이므로 같다.

**(2)** $\mathfrak{M}' = (D, I')$, $\mathfrak{M} = (D, I'|_M)$이고 두 구조의 정의역이 같으므로 할당의 집합 $\operatorname{Asg}(D)$도 같다. $M$의 모든 원소 $\sigma$에서 두 해석의 값은 $I'(\sigma)$로 같고, 특히 $k \ge 1$인 $k$자리 항 기호 $f$와 관계 기호 $R$에서 $f^{\mathfrak{M}} = f^{\mathfrak{M}'}$, $R^{\mathfrak{M}} = R^{\mathfrak{M}'}$이며, $0$자리 항 기호 $c$에서 $c^{\mathfrak{M}} = c^{\mathfrak{M}'}$이다. [[term-and-first-order-formula|항과 1차 논리식]]의 (4)에 의해 $M$-항과 $M$-논리식은 $M'$-항과 $M'$-논리식이기도 하므로 오른쪽 변들은 정의되어 있다.

(i) 항에 대한 귀납법(항과 1차 논리식의 (2))으로, 모든 $M$-항 $t$가 "모든 $s$에서 $t^{\mathfrak{M}}[s] = t^{\mathfrak{M}'}[s]$"라는 성질을 가짐을 보인다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)을 두 구조에 쓴다. $t = \langle x \rangle$이면 두 값은 모두 $s(x)$이다. $t = \langle c \rangle$이고 $c$가 $0$자리 항 기호이면 두 값은 $c^{\mathfrak{M}} = c^{\mathfrak{M}'}$이다. $t = f t_1 \dots t_k$이고 $k \ge 1$이면 귀납 가정에 의해 $t_i^{\mathfrak{M}}[s] = t_i^{\mathfrak{M}'}[s]$이고 $f^{\mathfrak{M}} = f^{\mathfrak{M}'}$이므로 두 값이 같다. 닫힌 항이면 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 이 값이 $t^{\mathfrak{M}}$과 $t^{\mathfrak{M}'}$이다.

(ii) 논리식에 대한 귀납법(항과 1차 논리식의 (2))으로, 모든 $M$-논리식 $A$가 "모든 $s$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[s]$일 때"라는 성질을 가짐을 보인다. 만족의 조건은 항의 값과 만족의 (2)이다. $A = \bot$이면 둘 다 성립하지 않는다. $A = R t_1 \dots t_k$이면 (i)에 의해 두 구조에서 항의 값의 열이 같고 $R^{\mathfrak{M}} = R^{\mathfrak{M}'}$이므로 두 조건이 같다. $A$가 $t_1 \doteq t_2$이면 (i)에 의해 두 조건이 같다. $A = \neg B$, $(B \ast C)$이면 두 조건은 같은 할당 $s$에서의 $B$, $C$의 만족으로 같은 모양으로 정해지므로 귀납 가정에 의해 같다. $A = \forall x B$이면 $\mathfrak{M} \models A[s]$는 "모든 $a \in D$에서 $\mathfrak{M} \models B[s[a/x]]$"이고, 두 구조의 정의역이 같으므로 귀납 가정을 할당 $s[a/x]$에 쓰면 이것은 "모든 $a \in D$에서 $\mathfrak{M}' \models B[s[a/x]]$", 곧 $\mathfrak{M}' \models A[s]$와 같다. $\exists$도 "모든"을 "어떤"으로 바꿔 같다.

(iii) 만족은 자유변수의 값으로 정해진다의 (3)에 의해 아무 할당 $s$를 잡으면 $M$-문장 $A$에서 $\mathfrak{M} \models A$인 것은 정확히 $\mathfrak{M} \models A[s]$일 때이고, $\mathfrak{M}'$에서도 같다([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)에 의해 $A$는 $M'$-문장이다). 할당은 항의 값과 만족의 (4)에 의해 있다. 그래서 (ii)에서 나온다. $\Gamma$에 대한 것은 원소마다 이것을 쓴 것이다. 끝 문장은 $M = L$, $M' = L(\mathfrak{a})$인 경우이다.

**(3)** (i) $A$에 나오는 $M$의 원소 전체의 집합을 $M_A$라 하자. $M_A \subseteq M$이므로 $M_A$는 어휘이고, $A$에 나오는 함수 기호, 관계 기호, 매개 상수는 모두 $M_A$의 원소이므로 항과 1차 논리식의 (4)에 의해 $A$는 $M_A$-논리식이다. (1)에 의해 $\mathfrak{M}_1|_{M_A}$과 $\mathfrak{M}_2|_{M_A}$는 정의역이 $D$이고 $M_A$의 원소 $\sigma$에서 해석의 값이 $I_1(\sigma) = I_2(\sigma)$이므로, L-구조의 (2)에 의해 같은 구조 $\mathfrak{M}_A$이다. (2)의 (ii)를 $\mathfrak{M}_1$과 $\mathfrak{M}_2$에 쓰면
$\mathfrak{M}_1 \models A[s]$인 것은 정확히 $\mathfrak{M}_A \models A[s]$일 때이고, 이것은 정확히 $\mathfrak{M}_2 \models A[s]$일 때이다. 문장에 대한 것은 이것과 만족은 자유변수의 값으로 정해진다의 (3)에서 나오고, 항에 대한 것은 항에 나오는 $M$의 원소의 집합으로 같은 논법을 (2)의 (i)에 쓴 것이다.

(ii) $\Gamma$의 어떤 원소에 나오는 $M$의 원소 전체의 집합을 $M_\Gamma$라 하자. $\Gamma$의 원소 $B$에 나오는 함수 기호, 관계 기호, 매개 상수는 $M_\Gamma$의 원소이므로 $B$는 $M_\Gamma$-논리식이고, 자유롭게 나오는 변수와 문장의 (1)에 의해 $M_\Gamma$-문장이다. (i)과 같이 $\mathfrak{M}_1|_{M_\Gamma} = \mathfrak{M}_2|_{M_\Gamma}$이고, (2)의 (iii)을 두 번 쓰면 된다.

**(4)** $M' - M$의 $k$자리 항 기호 $f$에서 $J(f) = D^{\{1, \dots, k\}} \times \{a\}$로 두고, $M' - M$의 관계 기호 $R$에서 $J(R) = \emptyset$으로 둔다. $J(f)$는 $D^{\{1, \dots, k\}}$의 모든 원소를 $a$로 보내는 함수이고, $\emptyset$은 $D^{\{1, \dots, k\}}$의 부분집합이다. $M'$의 원소 $\sigma$마다 $\sigma \in M$이면 $I(\sigma)$를, $\sigma \in M' - M$이면 $J(\sigma)$를 값으로 정하면, $M'$의 원소는 이 두 경우 가운데 정확히 하나에 들므로([[set-operations|집합 연산]]의 차집합) 값이 하나씩 정해진다. [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에 의해 이것이 $M'$에서 정의된 함수 $I'$이고, $M$에서는 $I$와, $M' - M$에서는 $J$와 같은 값을 갖는다. 각 값은 해석의 조건을 만족하므로 $\mathfrak{M}' = (D, I')$은 $M'$-구조이고, (1)에 의해 $\mathfrak{M}'|_M = \mathfrak{M}$이다. 언어 $L$에서 $L \subseteq L(\mathfrak{a})$이고 $L(\mathfrak{a}) - L$은 매개 상수 전체이므로([[first-order-language|1차 언어]]의 (4)), 매개 상수의 해석은 모두 $\{(\varepsilon, a)\}$, 곧 원소 $a$이다. 마지막 문장은 L-구조의 (3)의 $\emptyset$-구조 $(D, \emptyset)$에, 두 어휘 $\emptyset \subseteq M$으로 이것을 쓴 것이다. $D$가 공집합이 아니므로 $a \in D$가 있다.

**(5)** (i) $I_{c, b}$는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $M$에서 정의된 함수이다. $c$의 값 $\{(\varepsilon, b)\}$는 L-구조의 (1)에 의해 $\{\varepsilon\}$에서 $D$로의 함수이고, 다른 원소의 값은 $\mathfrak{M}$의 해석의 값이므로 $\mathfrak{M}[b/c]$는 $M$-구조이며 $c^{\mathfrak{M}[b/c]} = I_{c, b}(c)(\varepsilon) = b$이다. L-구조의 (1)에 의해 $I(c) = \{(\varepsilon, c^{\mathfrak{M}})\}$이므로 $I_{c, c^{\mathfrak{M}}}$은 모든 원소에서 $I$와 같은 값을 갖고, $\mathfrak{M}[c^{\mathfrak{M}}/c] = \mathfrak{M}$이다.

(ii) $\mathfrak{M}$과 $\mathfrak{M}[b/c]$는 정의역이 같고, 해석이 다를 수 있는 곳은 $c$뿐이다. $c$가 $A$에 나오지 않으므로 $A$에 나오는 $M$의 모든 원소에서 두 해석이 같고, (3)의 (i)에서 나온다.

(iii) 같은 까닭으로 (3)의 (ii)에서 나온다.
:::

## 예시와 반례

:::example[산술의 표준 모형의 축소]
[[structure-for-a-language|L-구조]]의 (4)의 $\mathfrak{N}$을 어휘 $\{\dot{0}, \dot{s}\}$로 축소한 구조 $\mathfrak{N}|_{\{\dot{0}, \dot{s}\}}$는 정의역이 $\mathbb{Z}_{\ge 0}$이고 $\dot{0}$을 $0$으로, $\dot{s}$를 $n + 1$을 주는 함수로 해석합니다. 덧셈, 곱셈, 순서의 해석은 버려집니다. (2)에 의해 $\{\dot{0}, \dot{s}\}$-문장 $\neg \exists x_1\, \dot{s}(x_1) \doteq \dot{0}$의 참은 두 구조에서 같고, $\mathfrak{N}$에서 참이므로 축소에서도 참입니다. 거꾸로 $\mathfrak{N}$은 이 축소의 $L_A$로의 확장 가운데 하나입니다. 같은 축소에 $\dot{+}$를 곱셈으로, $\dot{\times}$를 덧셈으로 해석하고 $\dot{<}$를 $\emptyset$으로 해석한 것도 확장이고, $L_A$-문장 $\exists x_1\, x_1 \mathrel{\dot{<}} \dot{s}(x_1)$은 $\mathfrak{N}$에서 참이지만 이 확장에서는 거짓입니다. 그래서 확장은 하나로 정해지지 않고, 새로 더한 기호가 나오는 문장의 참은 확장마다 다를 수 있습니다.
:::

:::example[매개 상수 하나의 해석 바꾸기]
$\mathfrak{M}$을 정의역이 $\mathbb{Z}_{\ge 0}$이고 $L_A$의 기호를 $\mathfrak{N}$과 같이 해석하며 모든 매개 상수 $\mathfrak{a}_n$을 $0$으로 해석하는 $L_A(\mathfrak{a})$-구조라 합시다. 이것은 (4)의 확장에서 $a = 0$으로 잡은 것입니다. $\mathfrak{M}[3/\mathfrak{a}_1]$은 $\mathfrak{a}_1$만 $3$으로 해석합니다. 문장 $\mathfrak{a}_1 \doteq \dot{0}$은 $\mathfrak{M}$에서 참이고 $\mathfrak{M}[3/\mathfrak{a}_1]$에서 거짓입니다. $\mathfrak{a}_1$이 나오지 않는 문장 $\mathfrak{a}_2 \doteq \dot{0}$은 (5)의 (ii)대로 두 구조에서 모두 참입니다.
:::

:::counterexample[정의역이 다른 두 구조]
(3)은 두 구조의 정의역이 같다는 가정을 씁니다. 빈 어휘 $\emptyset$의 구조 $(\{1\}, \emptyset)$과 $(\{1, 2\}, \emptyset)$은 해석이 둘 다 공함수 $\emptyset$이라 나오는 기호의 해석이 모두 같지만, 문장 $\forall x_1 \forall x_2\, x_1 \doteq x_2$는 앞의 구조에서 참이고 뒤의 구조에서 거짓입니다. 뒤의 구조에서 $x_1$의 값을 $1$, $x_2$의 값을 $2$로 주는 할당이 $x_1 \doteq x_2$를 만족시키지 않기 때문입니다. 이 문장에는 같음 기호와 변수만 나오고, 그 만족은 정의역의 크기에 기댑니다.
:::

## 확인 질문

:::check[$M = \emptyset$ 이면 $\mathfrak{M}'|_M$ 은 무엇인가?]
$I'|_\emptyset$은 정의역이 공집합인 함수, 곧 공함수 $\emptyset$이므로 $\mathfrak{M}'|_\emptyset = (D, \emptyset)$입니다. [[structure-for-a-language|L-구조]]의 (3)의 $\emptyset$-구조입니다.
:::

:::check[(5)의 (ii)에서 $c$ 가 $A$ 에 나오면 만족이 늘 달라지는가?]
아닙니다. $\mathfrak{M}[b/c]$에서 $b = c^{\mathfrak{M}}$이면 (5)의 (i)에 의해 같은 구조이므로 만족이 같습니다. 또 $A = (c \doteq c)$는 $c$가 나오지만 모든 구조에서 참입니다. (5)의 (ii)는 나오지 않을 때 같다는 것만 말합니다.
:::

:::check[$M \subseteq M'$ 이고 $\mathfrak{M}$ 이 $M$-구조이면, $\mathfrak{M}$ 의 $M'$ 으로의 확장의 정의역은 무엇인가?]
$\mathfrak{M}$의 정의역 $D$입니다. 확장 $\mathfrak{M}'$은 $\mathfrak{M}'|_M = \mathfrak{M}$인 구조이고, 축소는 정의역을 바꾸지 않으므로 (1)에 의해 정의역이 같아야 합니다.
:::
