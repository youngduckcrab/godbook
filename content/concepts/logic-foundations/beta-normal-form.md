---
title: 베타 정규형
title_en: Beta Normal Form
aliases: [람다 항의 정규형, 정규형을 갖는 항, beta normal form, normal form of a lambda term, normalizable term]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 베타 축약의 걸음이 나가지 않는 람다 항을 베타 정규형이라 한다. 베타 정규형은 λ 몇 개 뒤에 원자 항이 정규형인 인수들을 받은 꼴이고, 상수 없는 닫힌 정규형은 추상화이다. 정규형을 갖는다는 성질이 베타 동치에서 바뀌지 않는다는 것과, 정규형이 없는 항, 정규형이 있으면서 끝나지 않는 축약도 있는 항을 보인다.
requires: [church-rosser-theorem, beta-reduction, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, free-variables-of-a-lambda-term, named-abstraction, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "2.4절 Introduction to β-reduction, p.17–18; 4.2절, Corollary 4.2–4.4, p.28–29; 7.1절 Definitions, p.71–72"
    checked: original
    note: "출처는 베타 레덱스가 없는 항을 정규형이라 하고, 정규형에 닿지 않는 항의 예로 이 항목의 Ω 를 든다. (4)의 첫 문장은 Corollary 4.4 의 베타 부분이다. (6)은 출처의 (λx.y)Ω (p.72의 둘째 예)처럼 정규형도 있고 끝없는 축약도 있는 항이다."
  - ref: open-logic-project-text
    loc: "β-reduction 절, 정규형의 Definition, content/lambda-calculus/syntax/beta.tex:44–51"
    checked: original
    note: "출처의 정의는 더 베타 축약할 수 없는 항이라는 것으로, 이 항목의 정의와 같다. 정규형이 하나뿐이라는 것은 뒤에서 본다고 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
변수 $v_n$, 상수 $\mathsf{c}_n$, 원자 항, [[lambda-term|람다 항]], 순수한 항은 람다 항 항목의 것이고, $\operatorname{ren}_\xi$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x.M$, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\to_\beta^n$, $\twoheadrightarrow_\beta$, $=_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것이고, 정규형과 "정규형을 갖는다"는 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$과 첨자를 붙인 것은 항이고 $m$, $n$, $k$는 수이다.

**베타 정규형.** $\to_\beta$에 대한 정규형, 곧 $M \to_\beta P$인 항 $P$가 없는 항 $M$을 **베타 정규형**(beta normal form)이라 한다. $M \twoheadrightarrow_\beta N$이고 $N$이 베타 정규형이면 $M$이 베타 정규형 $N$을 갖는다고 한다. $\lambda^0 M = M$, $\lambda^{m+1}M = \lambda(\lambda^m M)$으로 쓴다.

다음이 성립한다.

1. (성분에서 읽기) 원자 항은 베타 정규형이다. $\lambda M$이 베타 정규형인 것은 정확히 $M$이 베타 정규형일 때이다. $MN$이 베타 정규형인 것은 정확히 $M$과 $N$이 베타 정규형이고 $M$이 추상화가 아닐 때이다. $\operatorname{ren}_\xi(M)$이 베타 정규형인 것, $\lambda x.M$이 베타 정규형인 것은 각각 정확히 $M$이 베타 정규형일 때이다.
2. (꼴) $M$이 베타 정규형인 것은 정확히 수 $m$, $k$, 원자 항 $a$, 베타 정규형 $N_1, \dots, N_k$가 있어
   $$M = \lambda^m(aN_1 \cdots N_k)$$
   일 때이다. 이때 $m$, $a$, $k$, $N_1, \dots, N_k$는 하나로 정해진다. $m = 0$인 것은 정확히 $M$이 추상화가 아닐 때이다.
3. (닫힌 순수한 정규형) 닫힌 순수한 항이 베타 정규형이면 추상화이다.
4. (정규형을 갖는 성질) $M =_\beta N$이고 $N$이 베타 정규형 $L$을 가지면 $M$도 $L$을 갖는다. $\lambda M$이 베타 정규형을 갖는 것은 정확히 $M$이 가질 때이다. $a$가 원자 항이면 $aN_1 \cdots N_k$가 베타 정규형을 갖는 것은 정확히 모든 $N_i$가 가질 때이고, 이때 $N_i$의 베타 정규형을 $L_i$라 하면 그것은 $aL_1 \cdots L_k$이다.
5. (정규형이 없는 항) $\boldsymbol{\Omega} \twoheadrightarrow_\beta P$인 것은 정확히 $P = \boldsymbol{\Omega}$일 때이고, $\boldsymbol{\Omega}$는 베타 정규형을 갖지 않는다.
6. (정규형이 있지만 끝나지 않는 축약도 있는 항) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^2 \mathsf{I}$이고 $\mathsf{I}$는 베타 정규형이다. 그러나 모든 $n$에서 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^n \mathsf{K}\mathsf{I}\boldsymbol{\Omega}$이다.
:::

:::english
Variables $v_n$, constants $\mathsf{c}_n$, atomic terms, lambda terms and pure terms are as in "lambda term"; $\operatorname{ren}_\xi$ is as in "renaming and simultaneous substitution"; closed terms are as in "free variables of a lambda term"; $\lambda x.M$, $\mathsf{I}$ and $\mathsf{K}$ are as in "named abstraction". $\to_\beta^n$, $\twoheadrightarrow_\beta$, $=_\beta$ and $\boldsymbol{\Omega}$ are as in "beta reduction", and normal forms and "has a normal form" are as in "confluent relation". $M$, $N$, with or without subscripts, are terms, and $m$, $n$, $k$ are numbers.

**Beta normal forms.** A normal form for $\to_\beta$, that is, a term $M$ for which there is no term $P$ with $M \to_\beta P$, is called a **beta normal form**. If $M \twoheadrightarrow_\beta N$ and $N$ is a beta normal form, we say that $M$ has the beta normal form $N$. We write $\lambda^0 M = M$ and $\lambda^{m+1}M = \lambda(\lambda^m M)$.

The following hold.

1. (Reading from the parts) Atomic terms are beta normal forms. $\lambda M$ is a beta normal form exactly when $M$ is. $MN$ is a beta normal form exactly when $M$ and $N$ are beta normal forms and $M$ is not an abstraction. $\operatorname{ren}_\xi(M)$ is a beta normal form exactly when $M$ is, and so is $\lambda x.M$.
2. (Shape) $M$ is a beta normal form exactly when there are numbers $m$, $k$, an atomic term $a$ and beta normal forms $N_1, \dots, N_k$ with
   $$M = \lambda^m(aN_1 \cdots N_k).$$
   In this case $m$, $a$, $k$, $N_1, \dots, N_k$ are uniquely determined. $m = 0$ exactly when $M$ is not an abstraction.
3. (Closed pure normal forms) A closed pure term that is a beta normal form is an abstraction.
4. (Having a normal form) If $M =_\beta N$ and $N$ has the beta normal form $L$, then $M$ also has $L$. $\lambda M$ has a beta normal form exactly when $M$ does. If $a$ is an atomic term, then $aN_1 \cdots N_k$ has a beta normal form exactly when every $N_i$ does, and then, writing $L_i$ for the beta normal form of $N_i$, it is $aL_1 \cdots L_k$.
5. (A term without a normal form) $\boldsymbol{\Omega} \twoheadrightarrow_\beta P$ exactly when $P = \boldsymbol{\Omega}$, and $\boldsymbol{\Omega}$ has no beta normal form.
6. (A term with a normal form and also reductions that do not end) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^2 \mathsf{I}$, and $\mathsf{I}$ is a beta normal form. But $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^n \mathsf{K}\mathsf{I}\boldsymbol{\Omega}$ for every $n$.
:::

## 직관

람다 항을 프로그램으로 보면 축약은 실행이고, 베타 정규형은 실행이 끝난 뒤의 값입니다. 값이 될 수 있는 항은 어떻게 생겼을까요? 줄일 곳이 없으려면 어디에도 $(\lambda M)N$이 없어야 합니다. 적용의 왼쪽을 따라 끝까지 내려가면 머리가 나오는데, 인수가 있는 머리가 추상화이면 줄일 수 있으니 머리는 변수나 상수입니다. 그 앞에 $\lambda$가 몇 개 붙는 것은 괜찮습니다. (2)가 이 그림입니다.

(3)은 재료가 하나도 주어지지 않은 상태에서 나올 수 있는 값은 함수뿐이라는 말입니다. 바깥을 가리키는 변수도 상수도 없으면 맨 앞의 머리로 쓸 것이 없으므로, 적어도 하나의 $\lambda$가 앞에 있어야 합니다.

프로그램이 끝나지 않을 수 있듯이 정규형이 없는 항도 있습니다. 또 정규형이 있어도 줄이는 순서를 잘못 고르면 끝나지 않을 수 있습니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 $\boldsymbol{\Omega}$를 버리는 항인데, 버리기 전에 $\boldsymbol{\Omega}$를 계산하려 들면 제자리를 돕니다. 처치–로서 정리는 끝에 닿으면 그 끝이 하나라고 말할 뿐, 어떤 순서로 가도 끝에 닿는다고 말하지 않습니다.

## 증명

:::idea
베타 축약의 (1)이 걸음의 꼴을 모두 적어 주므로, 걸음이 없다는 것은 그 꼴이 하나도 없다는 말입니다. 정규형을 갖는다는 성질은 처치–로서 정리가 옮겨 줍니다.
:::

:::hint
(2)는 $M$에 대한 귀납법입니다. $M = AB$이면 $A$는 추상화가 아닌 정규형이므로 귀납 가정에서 $\lambda$의 개수가 $0$입니다.
:::

:::hint
(4)에서 $aN_1 \cdots N_k$가 가는 항은 $aN_1' \cdots N_k'$ 꼴뿐이고, 이것이 정규형이면 성분도 모두 정규형입니다.
:::

:::proof
람다 항의 진술을 "항의 (2)", 베타 축약의 진술을 "베타의 (1)"처럼 인용한다.

**(1)** 원자 항, $\lambda M$, $MN$에 대한 것은 베타의 (1)에서 바로 나온다. $MN$에서 (iii)의 걸음이 있는 것은 정확히 $M$이 추상화일 때이다. $\operatorname{ren}_\xi(M)$에서 나가는 걸음이 있는 것은 베타의 (5)에 의해, $\lambda x.M$에서 나가는 걸음이 있는 것은 베타의 (8)에 의해 정확히 $M$에서 나가는 걸음이 있을 때이다.

**(2)** 오른쪽 꼴이면 베타 정규형이다. (1)에 의해 $aN_1 \cdots N_i$가 $i$에 대한 [[mathematical-induction|귀납법]]으로 베타 정규형이고(이것은 원자 항이거나 적용이므로 추상화가 아니다), $\lambda$를 붙여도 그렇다.

거꾸로 베타 정규형 $M$이 이 꼴이라는 것을 $M$에 대한 귀납법(항의 (1))으로 보인다. 원자 항이면 $m = k = 0$이다. $M = \lambda P$이면 $P$는 (1)에 의해 베타 정규형이고 $P = \lambda^m(aN_1 \cdots N_k)$이므로 $M = \lambda^{m+1}(aN_1 \cdots N_k)$이다. $M = AB$이면 (1)에 의해 $A$와 $B$는 베타 정규형이고 $A$는 추상화가 아니다. 귀납 가정의 꼴에서 $m \ge 1$이면 추상화이므로 $A = aN_1 \cdots N_k$이고 $M = aN_1 \cdots N_kB$이다.

$aN_1 \cdots N_k$는 추상화가 아니므로 $m = 0$인 것은 정확히 $M$이 추상화가 아닐 때이다. $\lambda^m P = \lambda^{m'}P'$이고 $P$, $P'$이 추상화가 아니면, $m$과 $m'$ 가운데 작은 것만큼 항의 (2)로 $\lambda$를 벗겨 $m = m'$, $P = P'$이다. $a$와 $N_1, \dots, N_k$가 정해지는 것은 항의 (7)이다.

**(3)** (2)의 꼴에서 $m = 0$이라 하면 $M = aN_1 \cdots N_k$이다. $a = v_n$이면 $n \in \operatorname{FV}(M)$이므로 닫힌 항이 아니고, $a = \mathsf{c}_n$이면 순수한 항이 아니다. 따라서 $m \ge 1$이다.

**(4)** $N \twoheadrightarrow_\beta L$이면 $M =_\beta L$이고, $L$이 베타 정규형이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M \twoheadrightarrow_\beta L$이다. 베타의 (3)에 의해 $\lambda M$이 가는 항은 정확히 $M \twoheadrightarrow_\beta M'$인 $\lambda M'$이고, (1)에 의해 $\lambda M'$이 베타 정규형인 것은 정확히 $M'$이 그럴 때이다. $aN_1 \cdots N_k$가 가는 항은 정확히 $N_i \twoheadrightarrow_\beta N_i'$인 $aN_1' \cdots N_k'$이고, 이것이 베타 정규형인 것은 (1)을 $k$번 써서 정확히 모든 $N_i'$이 베타 정규형일 때이다. 처치–로서 정리의 (2)에 의해 항이 갖는 베타 정규형은 많아야 하나이므로 이때 $N_i' = L_i$이다.

**(5)** 베타의 (10)에 의해 $\boldsymbol{\Omega}$에서 나가는 걸음은 $\boldsymbol{\Omega}$로 가는 것뿐이다. 걸음의 수에 대한 귀납법으로 $\boldsymbol{\Omega}$가 가는 항은 $\boldsymbol{\Omega}$뿐이고, $\boldsymbol{\Omega} \to_\beta \boldsymbol{\Omega}$이므로 이것은 베타 정규형이 아니다.

**(6)** 베타의 (10)에 의해 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^2 \mathsf{I}$이고, $\mathsf{I} = \lambda v_0$은 (1)에 의해 베타 정규형이다. $\boldsymbol{\Omega} \to_\beta \boldsymbol{\Omega}$이므로 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta \mathsf{K}\mathsf{I}\boldsymbol{\Omega}$이고, 이 걸음을 $n$번 되풀이한다.
:::

## 예시와 반례

:::example[정규형의 꼴 읽기]
$\mathsf{S} = \lambda\lambda\lambda(v_2v_0(v_1v_0))$은 베타 정규형입니다. (2)의 꼴로 $m = 3$, $a = v_2$, $k = 2$, $N_1 = v_0$, $N_2 = v_1v_0$입니다. $\mathsf{K} = \lambda\lambda v_1$은 $m = 2$, $a = v_1$, $k = 0$입니다.
:::

:::example[상수가 있는 닫힌 정규형]
$\mathsf{c}_0(\lambda v_0)$은 닫힌 베타 정규형이지만 추상화가 아닙니다. 상수가 머리이기 때문입니다. (3)의 "순수한"을 빼면 거짓이 됩니다.
:::

:::counterexample[정규형 둘을 적용하면 정규형이 없을 수 있다]
$\lambda(v_0v_0)$은 베타 정규형이지만 그것을 자기 자신에 적용한 $\boldsymbol{\Omega}$는 베타 정규형을 갖지 않습니다. 머리가 원자 항이면 (4)에 의해 인수가 정규형을 갖는 것만 보면 되지만, 머리가 추상화이면 그렇지 않습니다.
:::

:::counterexample[정규형을 갖는 항의 성분이 정규형을 갖지 않을 수 있다]
$\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 베타 정규형 $\mathsf{I}$를 갖지만 그 인수 $\boldsymbol{\Omega}$는 갖지 않습니다. 머리 $\mathsf{K}$가 추상화이고 그 인수를 버리기 때문입니다.
:::

## 확인 질문

:::check[$v_0\boldsymbol{\Omega}$는 베타 정규형을 갖는가?]
갖지 않습니다. (4)에 의해 $v_0\boldsymbol{\Omega}$가 베타 정규형을 가지려면 $\boldsymbol{\Omega}$가 가져야 하는데 (5)에 의해 그렇지 않습니다.
:::

:::check[베타 정규형에 대입을 하면 베타 정규형인가?]
그렇지 않을 수 있습니다. $M = v_0v_1$은 베타 정규형이지만 $M[\mathsf{I}] = \mathsf{I}v_0$은 아닙니다. 변수를 변수로 바꾸는 이름 바꾸기는 (1)에 의해 정규형을 정규형으로 보냅니다.
:::
