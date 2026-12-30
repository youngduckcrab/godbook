---
title: 닫힌 정규형과 유형이 없는 항
title_en: Closed Normal Forms and Untypable Terms
aliases: [유형을 갖는 정규형, 유형이 없는 람다 항, 닫힌 항이 없는 유형, inhabitation, closed normal inhabitants, untypable term]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 유형을 갖는 항이 강정규화하므로, 어떤 유형의 닫힌 항을 찾으려면 정규형만 살피면 된다. 화살표가 아닌 유형에는 상수 없는 닫힌 항이 없고, 명제 변수처럼 화살표가 아닌 유형만 이어 만든 유형의 닫힌 정규형은 인수 하나를 돌려주는 항뿐이다. 함수를 거듭 적용하는 유형의 닫힌 정규형도 모두 구한다. 강정규화하지만 유형을 갖지 않는 항도 있다.
requires: [simply-typed-lambda-terms, generation-and-substitution-for-typing, subject-reduction, strongly-normalizing-term, strong-normalization-of-simple-types, beta-normal-form, beta-reduction, church-rosser-theorem, eta-reduction, named-abstraction, lambda-term, propositional-formula, unique-readability-of-propositional-formulas, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.1절, p.53; 6.2절 Connections to propositional logic, p.54; 7.2절, p.72; 6.11절 Classical logic vs. intuitionistic logic, Exercise 32, p.70; 8.8절, Proposition 8.8, 8.9, p.83–84"
    checked: original
    note: "출처는 p.53 에서 λx.xx 가 유형을 갖지 않는다고 하고, p.54 에서 일곱 유형에 대해 닫힌 항이 있는지를 묻고 항을 적거나 찾을 수 없다고 적는다. 그 가운데 A → A → A 의 두 항은 이 항목의 (4)에서 C 가 화살표가 아닌 유형일 때의 것이다. p.72 는 Ω 가 유형을 갖지 않는 것이 우연이 아니라고 적고 두 정규화 정리를 진술한다. '화살표가 겹친 유형에 닫힌 항이 없다는 것을 확인하기'의 유형은 Exercise 32 의 퍼스의 법칙이다. Proposition 8.8 과 8.9 는 유형 변수를 묶는 체계(System F)에서 bool 과 nat 의 닫힌 항을 긴 정규형으로 구하는 것으로, 머리 변수를 차례로 고르는 길이 (4)와 (5)의 것과 같다. 출처는 βη 동치로 견주므로 (5)의 𝖨 와 λλF₁ 을 나누지 않는다."
  - ref: open-logic-project-text
    loc: "Types 절, 자기 적용과 ⊥ 에 관한 문단, content/proof-theory/propositions-as-types/types.tex:78–101"
    checked: original
    note: "출처는 λx.xx 가 유형을 갖지 않는다는 것과, 자연연역이 무모순이므로 유형이 ⊥ 인 닫힌 증명 항이 없다는 것을 적는다. 뒤의 것은 (3)의 ⊥ 의 경우에 해당하고, 이 항목은 정규형의 꼴에서 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유형, 화살표가 아닌 유형, 맥락 $\Gamma$, $\Gamma_n$, 상수의 유형 배정 $\mathcal{T}$, $\Gamma \vdash_{\mathcal{T}} M : A$, $\Gamma \vdash M : A$(상수에 유형을 주지 않을 때), "유형을 갖는다"는 [[simply-typed-lambda-terms|단순 유형]]의 것이다. $\mathrm{SN}$은 [[strongly-normalizing-term|강정규화하는 항]]의 것이고, 베타 정규형과 $\lambda^m M$은 [[beta-normal-form|베타 정규형]]의 것, $=_\beta$와 $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. 원자 항은 [[lambda-term|람다 항]]의 것이다. $m$, $k$, $i$, $n$은 수이고 $A$, $B_i$, $C$, $C_i$, $D$는 유형이다.

1. (유형이 없는 항) $M \notin \mathrm{SN}$이면 $M$은 어떤 $\mathcal{T}$에 대해서도 유형을 갖지 않는다. 특히 $\boldsymbol{\Omega}$와 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$가 그렇다. 거꾸로는 성립하지 않는다. $\lambda(v_0v_0)$은 베타 정규형이어서 $\mathrm{SN}$의 원소이지만 어떤 $\mathcal{T}$에 대해서도 유형을 갖지 않는다.
2. (유형을 갖는 정규형의 꼴) $M$이 베타 정규형이고 $\Gamma \vdash_{\mathcal{T}} M : A$이며, $M$이 추상화가 아니거나 $A$가 화살표가 아닌 유형이라 하자. 그러면 $M = aN_1 \cdots N_k$이고 $\Gamma \vdash_{\mathcal{T}} a : B_1 \to \cdots \to B_k \to A$인 원자 항 $a$, 베타 정규형 $N_1, \dots, N_k$, 유형 $B_1, \dots, B_k$가 있고, 모든 $i$에서 $\Gamma \vdash_{\mathcal{T}} N_i : B_i$이다.
3. (닫힌 항이 없는 유형) $\varepsilon \vdash M : A$인 항 $M$이 있으면 $A$는 화살표 유형이다. 따라서 $p_n$, $\bot$, $\neg B$, $(B \land C)$, $(B \lor C)$ 꼴의 유형 $A$에는 $\varepsilon \vdash M : A$인 항 $M$이 없다.
4. (인수 하나를 돌려주는 항) $C_1, \dots, C_m$, $D$가 화살표가 아닌 유형이라 하자. $N$이 베타 정규형이고 $\varepsilon \vdash N : C_1 \to \cdots \to C_m \to D$인 것은 정확히 $N = \lambda^m v_{m-i}$이고 $C_i = D$인 $i$($1 \le i \le m$)가 있을 때이다. 특히 $C$가 화살표가 아닌 유형이고 $\varepsilon \vdash M : C \to C$이면 $M =_\beta \mathsf{I}$이다.
5. (거듭 적용하는 항) $F_0 = v_0$, $F_{n+1} = v_1F_n$으로 두고 $C$가 화살표가 아닌 유형이라 하자. $N$이 베타 정규형이고 $\varepsilon \vdash N : (C \to C) \to C \to C$인 것은 정확히 $N = \mathsf{I}$이거나 $N = \lambda\lambda F_n$인 수 $n$이 있을 때이다. 이 항들은 서로 다르고, 어느 둘도 베타 동치가 아니다.
:::

:::english
Types, non-arrow types, contexts $\Gamma$, $\Gamma_n$, assignments $\mathcal{T}$ of types to constants, $\Gamma \vdash_{\mathcal{T}} M : A$, $\Gamma \vdash M : A$ (when no types are given to constants) and "typable" are as in "simple types". $\mathrm{SN}$ is as in "strongly normalizing term", beta normal forms and $\lambda^m M$ are as in "beta normal form", $=_\beta$ and $\boldsymbol{\Omega}$ are as in "beta reduction", and $\mathsf{I}$, $\mathsf{K}$ are as in "named abstraction". Atomic terms are as in "lambda term". $m$, $k$, $i$, $n$ are numbers and $A$, $B_i$, $C$, $C_i$, $D$ are types.

1. (Untypable terms) If $M \notin \mathrm{SN}$, then $M$ is not typable with respect to any $\mathcal{T}$. In particular this holds for $\boldsymbol{\Omega}$ and $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$. The converse fails: $\lambda(v_0v_0)$ is a beta normal form, hence belongs to $\mathrm{SN}$, but it is not typable with respect to any $\mathcal{T}$.
2. (Shape of typed normal forms) Let $M$ be a beta normal form with $\Gamma \vdash_{\mathcal{T}} M : A$, and suppose that $M$ is not an abstraction or that $A$ is a non-arrow type. Then there are an atomic term $a$, beta normal forms $N_1, \dots, N_k$ and types $B_1, \dots, B_k$ with $M = aN_1 \cdots N_k$ and $\Gamma \vdash_{\mathcal{T}} a : B_1 \to \cdots \to B_k \to A$, and $\Gamma \vdash_{\mathcal{T}} N_i : B_i$ for every $i$.
3. (Types without closed terms) If there is a term $M$ with $\varepsilon \vdash M : A$, then $A$ is an arrow type. Hence for a type $A$ of the form $p_n$, $\bot$, $\neg B$, $(B \land C)$ or $(B \lor C)$ there is no term $M$ with $\varepsilon \vdash M : A$.
4. (Terms returning one argument) Let $C_1, \dots, C_m$, $D$ be non-arrow types. $N$ is a beta normal form with $\varepsilon \vdash N : C_1 \to \cdots \to C_m \to D$ exactly when $N = \lambda^m v_{m-i}$ for some $i$ with $1 \le i \le m$ and $C_i = D$. In particular, if $C$ is a non-arrow type and $\varepsilon \vdash M : C \to C$, then $M =_\beta \mathsf{I}$.
5. (Iterating terms) Put $F_0 = v_0$ and $F_{n+1} = v_1F_n$, and let $C$ be a non-arrow type. $N$ is a beta normal form with $\varepsilon \vdash N : (C \to C) \to C \to C$ exactly when $N = \mathsf{I}$ or $N = \lambda\lambda F_n$ for some number $n$. These terms are pairwise distinct, and no two of them are beta equivalent.
:::

## 직관

어떤 유형의 닫힌 항이 있는지를 묻는 것은, 재료를 하나도 받지 않고 그 모양의 물건을 만들 수 있는지를 묻는 것과 같습니다. 항은 끝없이 많으므로 하나씩 살필 수는 없습니다. 그런데 유형을 갖는 항은 모두 정규형에 닿고 유형은 축약해도 그대로이므로, 어떤 항이 있다면 정규형도 있습니다. 그래서 정규형만 살피면 됩니다.

정규형은 유형이 이끄는 대로 거의 정해집니다. 유형 $A \to B$의 닫힌 정규형은 추상화입니다. $\lambda$를 벗기면 재료가 하나 늘어난 자리에서 유형 $B$의 정규형을 찾는 문제가 됩니다. 유형이 화살표가 아니면 (2)에 의해 머리에 놓을 재료를 골라야 하고, 그 재료의 유형은 맨 끝이 우리가 찾는 유형이어야 합니다. 이렇게 거꾸로 거슬러 가며 가능한 항을 모두 적는 것이 (4)와 (5)입니다.

유형 $p_1 \to p_1$의 닫힌 항이 베타 동치를 빼면 $\mathsf{I}$ 하나라는 것은 이렇게 읽을 수 있습니다. $p_1$이 무엇인지 모르는 채로 $p_1$의 물건을 받아 $p_1$의 물건을 돌려주려면, 받은 것을 그대로 돌려주는 수밖에 없습니다. $p_1$의 함수까지 하나 받으면 그것을 몇 번 거듭 쓸지를 고를 수 있고, 그 횟수가 (5)의 $n$입니다.

(5)의 목록에 $\mathsf{I}$가 따로 있는 까닭은 $\mathsf{I} = \lambda v_0$과 $\lambda\lambda F_1 = \lambda\lambda(v_1v_0)$이 베타 동치가 아니기 때문입니다. 에타 축약까지 쓰면 뒤의 것이 앞의 것으로 갑니다.

## 증명

:::idea
강정규화와 주어 축약으로 정규형만 보면 되게 만들고, 정규형의 꼴과 유형의 되읽기를 번갈아 씁니다.
:::

:::hint
(3)에서 $M$의 베타 정규형은 닫힌 순수한 항입니다. 그런 정규형이 어떤 꼴인지 이미 압니다.
:::

:::hint
(4)는 맥락에 든 유형이 모두 화살표가 아닌 경우로 넓혀서 $m$에 대한 귀납법을 씁니다. 화살표 유형의 정규형이 추상화가 아니라면 머리의 유형이 화살표 유형이어야 합니다.
:::

:::hint
(5)에서는 유형 $C$의 정규형을 맥락 $\langle C, C \to C \rangle$에서 찾습니다. 머리가 $v_1$이면 인수는 정확히 하나이고, 그 인수도 같은 맥락의 유형 $C$의 정규형입니다.
:::

:::proof
[[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 진술을 "되읽기의 (1)"처럼, 베타 정규형의 진술을 "정규형의 (2)"처럼 인용한다. [[unique-readability-of-propositional-formulas|논리식의 유일한 읽기]]의 (5)에 의해 $(A \to B) = (A' \to B')$이면 $A = A'$, $B = B'$이다. 이것을 "유형의 읽기"라 한다. $\Gamma \vdash M : A$이면 단순 유형의 (3)에 의해 $M$은 순수한 항이고, (4)에 의해 $M$의 자유 변수의 번호는 $\operatorname{len}(\Gamma)$보다 작다. 이것을 "변수의 범위"라 한다.

**(1)** 첫 문장은 [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (3)의 대우이다. 두 항이 $\mathrm{SN}$의 원소가 아니라는 것은 강정규화하는 항의 (7)의 (vii)이다. 정규형의 (1)에 의해 $\lambda(v_0v_0)$은 베타 정규형이고, 강정규화하는 항의 (3)에 의해 $\mathrm{SN}$의 원소이며, 되읽기의 (5)에 의해 유형을 갖지 않는다.

**(2)** $A$가 화살표가 아닌 유형이면 되읽기의 (1)의 (iii)에 의해 $M$은 추상화가 아니다. 그러므로 어느 경우에나 $M$은 추상화가 아니고, 정규형의 (2)에 의해 $M = aN_1 \cdots N_k$이며 $a$는 원자 항, $N_i$는 베타 정규형이다. 되읽기의 (1)의 (v)에 의해 유형 $B_1, \dots, B_k$가 있다.

**(3)** $\varepsilon \vdash M : A$라 하자. 단순 유형의 강정규화의 (4)에 의해 $M$의 베타 정규형 $N$이 있고 $\varepsilon \vdash N : A$이다. 변수의 범위에 의해 $N$은 닫힌 순수한 항이므로 정규형의 (3)에 의해 추상화이고, 되읽기의 (1)의 (iii)에 의해 $A$는 화살표 유형이다. 논리식의 유일한 읽기의 (6)에 의해 원자 논리식과 $\neg B$, $(B \land C)$, $(B \lor C)$는 화살표 유형이 아니다.

**(4)** 다음을 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. *모든 $\Gamma_j$가 화살표가 아닌 유형인 맥락 $\Gamma$와 화살표가 아닌 유형 $C_1, \dots, C_m$, $D$에 대하여 $\Delta = C_m \cdot (\cdots (C_1 \cdot \Gamma) \cdots)$로 두면, $N$이 베타 정규형이고 $\Gamma \vdash N : C_1 \to \cdots \to C_m \to D$인 것은 정확히 $N = \lambda^m v_j$이고 $j < \operatorname{len}(\Delta)$, $\Delta_j = D$인 $j$가 있을 때이다.*

오른쪽이 성립하면 $\Delta \vdash v_j : D$이므로 추상화의 규칙을 $m$번 써서 $\Gamma \vdash \lambda^m v_j : C_1 \to \cdots \to C_m \to D$이고, 정규형의 (2)에 의해 $\lambda^m v_j$는 베타 정규형이다. 왼쪽이 성립한다고 하자.

$m = 0$이면 $\Delta = \Gamma$이고 $\Gamma \vdash N : D$이다. (2)에 의해 $N = aN_1 \cdots N_k$이고, 변수의 범위에 의해 $N$이 순수한 항이므로 $a = v_j$이며, $\Gamma_j = B_1 \to \cdots \to B_k \to D$이다. $\Gamma_j$는 화살표가 아닌 유형이므로 $k = 0$이고, $N = v_j$, $\Gamma_j = D$이다.

$m$에서 성립한다고 하고 유형이 $C_1 \to \cdots \to C_{m+1} \to D$라 하자. $N$이 추상화가 아니면 (2)에 의해 $N$의 머리는 어떤 $v_j$이고 $\Gamma_j = B_1 \to \cdots \to B_k \to (C_1 \to \cdots \to D)$인데, 이것은 $k = 0$이어도 화살표 유형이므로 가정에 어긋난다. 따라서 $N = \lambda P$이고, 되읽기의 (1)의 (iii)과 유형의 읽기에 의해 $C_1 \cdot \Gamma \vdash P : C_2 \to \cdots \to C_{m+1} \to D$이며, 정규형의 (1)에 의해 $P$는 베타 정규형이다. 맥락 $C_1 \cdot \Gamma$의 유형도 모두 화살표가 아니므로 귀납 가정에 의해 $P = \lambda^m v_j$이고 $\Delta_j = D$이다. $N = \lambda^{m+1}v_j$이다.

이제 $\Gamma = \varepsilon$으로 둔다. $\operatorname{len}(\Delta) = m$이고 $0 \le j < m$에서 $\Delta_j = C_{m-j}$이다. $i = m - j$로 두면 $1 \le i \le m$이고 $C_i = D$, $N = \lambda^m v_{m-i}$이다.

마지막 문장에서 $M$의 베타 정규형 $N$은 단순 유형의 강정규화의 (4)에 의해 $\varepsilon \vdash N : C \to C$이다. $m = 1$이므로 $N = \lambda v_0 = \mathsf{I}$이고 $M =_\beta \mathsf{I}$이다.

**(5)** $E = (C \to C)$로 두고, 맥락 $\Delta = C \cdot (E \cdot \varepsilon)$에서 $\Delta_0 = C$, $\Delta_1 = E$이다.

*오른쪽이면 왼쪽이다.* 단순 유형의 (5)에 의해 $\varepsilon \vdash \mathsf{I} : E \to E$이고 $\mathsf{I}$는 베타 정규형이다. $n$에 대한 귀납법으로 $\Delta \vdash F_n : C$이고 정규형의 (1)에 의해 $F_n$은 베타 정규형이다. $F_0 = v_0$이고, $F_{n+1} = v_1F_n$에서 $v_1$의 유형이 $C \to C$이며 $v_1$은 추상화가 아니기 때문이다. 추상화의 규칙을 두 번 쓰면 $\varepsilon \vdash \lambda\lambda F_n : E \to E$이다.

*왼쪽이면 오른쪽이다.* $N$이 베타 정규형이고 $\varepsilon \vdash N : E \to E$라 하자. 변수의 범위와 정규형의 (3)에 의해 $N = \lambda P$이고, $E \cdot \varepsilon \vdash P : E$이며 $P$는 베타 정규형이다.

$P$가 추상화가 아니면 (2)와 변수의 범위에 의해 $P = v_0N_1 \cdots N_k$이고 $E = B_1 \to \cdots \to B_k \to E$이다. $k \ge 1$이면 [[propositional-formula|명제 논리식]]의 (3)에 의해 오른쪽이 $E$보다 길므로 $k = 0$이고, $P = v_0$, $N = \mathsf{I}$이다.

$P = \lambda Q$이면 $\Delta \vdash Q : C$이고 $Q$는 베타 정규형이다. *$\Delta \vdash Q : C$인 베타 정규형 $Q$는 어떤 $F_n$이다.* 이것을 길이 $|Q|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $C$가 화살표가 아닌 유형이므로 (2)와 변수의 범위에 의해 $Q = v_jN_1 \cdots N_k$이고 $j$는 $0$이나 $1$이며 $\Delta_j = B_1 \to \cdots \to B_k \to C$이다. $j = 0$이면 $\Delta_0 = C$가 화살표가 아닌 유형이므로 $k = 0$이고 $Q = v_0 = F_0$이다. $j = 1$이면 $C \to C = B_1 \to \cdots \to B_k \to C$이다. $k = 0$이면 $C \to C = C$가 되어 $C$가 화살표가 아니라는 것에 어긋난다. $k \ge 1$이면 유형의 읽기에 의해 $B_1 = C$이고 $C = B_2 \to \cdots \to B_k \to C$인데, $C$는 화살표가 아닌 유형이므로 $k = 1$이다. 따라서 $Q = v_1N_1$이고 $\Delta \vdash N_1 : C$이며 $N_1$은 $Q$보다 짧은 베타 정규형이다. 귀납 가정에 의해 $N_1 = F_n$이고 $Q = F_{n+1}$이다. 그러므로 $N = \lambda\lambda F_n$이다.

*서로 다르다.* 람다 항의 (4)에 의해 $|F_{n+1}| = |F_n| + 2$이므로 $n \ne n'$이면 $F_n \ne F_{n'}$이고, 람다 항의 (2)에 의해 $\lambda\lambda F_n \ne \lambda\lambda F_{n'}$이다. $v_0$은 추상화가 아니므로 $\lambda v_0 \ne \lambda\lambda F_n$이다. 서로 다른 베타 정규형은 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 베타 동치가 아니다.
:::

## 예시와 반례

:::example[두 인수의 유형이 다르면 하나뿐이다]
유형 $p_1 \to p_2 \to p_1$에서 $D = p_1$인 자리는 $i = 1$뿐이므로, (4)에 의해 닫힌 정규형은 $\lambda\lambda v_1 = \mathsf{K}$ 하나입니다. 유형 $p_1 \to p_1 \to p_1$에서는 $i = 1, 2$가 모두 되어 $\lambda\lambda v_1$과 $\lambda\lambda v_0$ 둘입니다. 유형 $p_1 \to p_2$에서는 되는 $i$가 없으므로 닫힌 정규형이 없고, 강정규화와 [[subject-reduction|주어 축약]]에 의해 $\varepsilon \vdash M : p_1 \to p_2$인 $M$도 없습니다.
:::

:::example[화살표가 겹친 유형에 닫힌 항이 없다는 것을 확인하기]
$A = ((p_1 \to p_2) \to p_1) \to p_1$에 닫힌 항이 있다면 베타 정규형 $\lambda P$가 있고, 맥락 $\langle (p_1 \to p_2) \to p_1 \rangle$에서 $P$의 유형이 $p_1$입니다. (2)에 의해 $P = v_0N_1$이고 $N_1$의 유형은 $p_1 \to p_2$입니다. $N_1$이 추상화가 아니면 머리 $v_0$의 유형이 $p_1 \to p_2$로 끝나야 하는데 그렇지 않습니다. 그래서 $N_1 = \lambda Q$이고 $Q$는 맥락 $\langle p_1,\ (p_1 \to p_2) \to p_1 \rangle$에서 유형 $p_2$를 갖습니다. 두 유형의 끝이 모두 $p_1$이므로 $Q$의 머리로 쓸 변수가 없습니다. 그러므로 $\varepsilon \vdash M : A$인 항 $M$은 없습니다.
:::

:::counterexample[상수에 유형을 주면 닫힌 항이 생길 수 있다]
$\mathcal{T}(0) = \{p_1\}$이면 $\varepsilon \vdash_{\mathcal{T}} \mathsf{c}_0 : p_1$이고, 닫힌 항 $\lambda\mathsf{c}_0$은 유형 $p_1 \to p_1$을 가지면서 $\mathsf{I}$와 베타 동치가 아닙니다. (3)과 (4)가 상수에 유형을 주지 않은 $\varepsilon \vdash M : A$에 대한 것이라는 데 주의합니다.
:::

:::counterexample[화살표 유형을 넣으면 (4)의 목록이 모자란다]
$C = p_1 \to p_1$이면 $C \to C$의 닫힌 정규형은 $\mathsf{I}$만이 아닙니다. (5)에 의해 $\lambda\lambda v_0$, $\lambda\lambda(v_1(v_1v_0))$ 들이 더 있습니다. (4)의 마지막 문장에서 $C$가 화살표가 아니라는 조건을 뺄 수 없습니다.
:::

:::example[𝖨 와 한 번 적용하는 항]
(5)의 $\mathsf{I}$와 $\lambda\lambda F_1 = \lambda\lambda(v_1v_0)$은 베타 동치가 아닙니다. 그러나 [[eta-reduction|에타 축약]]으로는 $\lambda(v_1v_0) = \lambda(\operatorname{ren}_{\mathsf{s}}(v_0)v_0) \to_\eta v_0$이므로 $\lambda\lambda(v_1v_0) \to_\eta \lambda v_0 = \mathsf{I}$입니다.
:::

## 확인 질문

:::check[유형 $p_1 \to p_2 \to p_1 \to p_1$의 닫힌 베타 정규형을 모두 적어라.]
$m = 3$이고 $C_1 = C_3 = p_1$이 $D$와 같으므로 $i = 1$과 $i = 3$입니다. (4)에 의해 $\lambda\lambda\lambda v_2$와 $\lambda\lambda\lambda v_0$ 둘입니다.
:::

:::check[$\varepsilon \vdash M : \neg p_1 \to \neg p_1$이면 $M$은 무엇과 베타 동치인가?]
$\neg p_1$은 화살표 유형이 아니므로 (4)에 의해 $M =_\beta \mathsf{I}$입니다. 이 단원의 유형 규칙은 $\neg p_1$을 명제 변수와 똑같이 다룹니다.
:::
