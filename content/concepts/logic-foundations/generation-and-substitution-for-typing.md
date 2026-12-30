---
title: 유형의 되읽기와 대입
title_en: Generation and Substitution for Typing
aliases: [유형 규칙의 되읽기, 생성 보조정리, 유형의 약화, 유형의 대입 보조정리, generation lemma, inversion lemma for typing, weakening for typing, substitution lemma for typing]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 유형을 갖는 항의 꼴을 보면 어느 유형 규칙이 쓰였는지 되읽을 수 있다. 이것으로 변수의 이름을 바꾸거나 맥락을 늘려도 유형이 그대로이고, 변수 자리에 맞는 유형의 항을 넣으면 유형이 지켜진다는 것을 증명한다. 변수를 자기 자신에 적용한 항은 어떤 맥락에서도 유형을 갖지 않는다.
requires: [simply-typed-lambda-terms, composition-of-substitutions, closure-under-operations, unique-readability-of-propositional-formulas, propositional-formula, string-of-symbols, lambda-term, renaming-and-simultaneous-substitution, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.1절 Simple types and simply-typed terms, p.53; 6.6절, Theorem 6.1 의 증명, p.62–63"
    checked: original
    note: "출처는 p.53 에서 항의 꼴마다 유형 규칙이 정확히 하나라고 적고 λx.xx 가 유형을 갖지 않는다고 하며, 그 증명은 연습문제로 둔다. 유형의 대입은 Theorem 6.1 의 증명이 가리키는 보조정리이다. 예시의 λλ(v_1(v_1v_0)) 은 출처가 p.53 에서 유도를 적는 항 λx.λy.x(xy) 이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean:70–125"
    checked: original
    note: "perm, weaken, subst_aux, preservation_open 이 이 항목의 (2)와 (3)에 해당한다. 출처의 맥락은 이름에 유형을 붙인 목록이어서 순서 바꾸기와 약화를 따로 증명하고, 이 항목은 이름 바꾸기 하나로 묶어 증명한다."
  - ref: open-logic-project-text
    loc: "Types 절의 자기 적용에 관한 문단, content/proof-theory/propositions-as-types/types.tex:78–86"
    checked: original
    note: "출처는 λx.xx 가 유형을 갖지 않는 까닭을, 앞의 x 의 유형 A → B 의 진부분논리식이 A 여서 둘이 같을 수 없다는 것으로 설명한다. (5)에 해당한다."
  - ref: plfa
    loc: "Properties 장, Renaming 절(rename), src/plfa/part2/Properties.lagda.md:387–447; Substitution 절(subst), 547–591; Lambda 장, Non-examples 절, src/plfa/part2/Lambda.lagda.md:1377–1400"
    checked: original
    note: "rename 은 변수의 유형을 지키는 바꾸기가 유형 판단을 옮긴다는 것으로 (2)의 한 방향이고, subst 는 닫힌 항을 넣는 경우의 대입 보조정리로 (3)에 해당한다. Non-examples 절은 λx.xx 가 빈 맥락에서 유형을 갖지 않는다는 것을 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유형, 화살표 유형, 맥락 $\Gamma$, $\Gamma_n$, $A \cdot \Gamma$, 상수의 유형 배정 $\mathcal{T}$, $\Gamma \vdash_{\mathcal{T}} M : A$, $B_1 \to \cdots \to B_k \to A$는 [[simply-typed-lambda-terms|단순 유형]]의 것이고, 길이와 이어 붙이기는 [[string-of-symbols|기호열]]의 것이다. 수, 변수 $v_n$, 상수 $\mathsf{c}_n$, [[lambda-term|람다 항]]은 람다 항 항목의 것이고, 이름 바꾸기 $\xi$, $\mathsf{s}$와 $\operatorname{ren}_\xi$, 대입 $\sigma$와 $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이며, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x.M$과 $M[N/x]$는 [[named-abstraction|이름 있는 추상화]]의 것, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것이다. 아래에서 $\mathcal{T}$는 상수의 유형 배정, $\Gamma$, $\Delta$는 맥락, $A$, $B$, $C$와 첨자를 붙인 것은 유형, $M$, $N$, $H$는 항, $n$, $k$는 수이다.

1. (되읽기)
   - (i) $\Gamma \vdash_{\mathcal{T}} v_n : A$인 것은 정확히 $n < \operatorname{len}(\Gamma)$이고 $A = \Gamma_n$일 때이다.
   - (ii) $\Gamma \vdash_{\mathcal{T}} \mathsf{c}_n : A$인 것은 정확히 $A \in \mathcal{T}(n)$일 때이다.
   - (iii) $\Gamma \vdash_{\mathcal{T}} \lambda M : A$인 것은 정확히 $A = (B \to C)$이고 $B \cdot \Gamma \vdash_{\mathcal{T}} M : C$인 유형 $B$, $C$가 있을 때이다.
   - (iv) $\Gamma \vdash_{\mathcal{T}} MN : A$인 것은 정확히 $\Gamma \vdash_{\mathcal{T}} M : B \to A$이고 $\Gamma \vdash_{\mathcal{T}} N : B$인 유형 $B$가 있을 때이다.
   - (v) $\Gamma \vdash_{\mathcal{T}} HN_1 \cdots N_k : A$인 것은 정확히 $\Gamma \vdash_{\mathcal{T}} H : B_1 \to \cdots \to B_k \to A$이고 $1 \le i \le k$인 모든 $i$에서 $\Gamma \vdash_{\mathcal{T}} N_i : B_i$인 유형 $B_1, \dots, B_k$가 있을 때이다.

   특히 $MN$이 유형을 가지면 $M$과 $N$도 유형을 갖고, $\lambda M$이 유형을 가지면 $M$도 유형을 갖는다.
2. (이름 바꾸기) $\xi$가 이름 바꾸기이고, 모든 $n \in \operatorname{FV}(M)$에서 $n < \operatorname{len}(\Gamma)$, $\xi(n) < \operatorname{len}(\Delta)$, $\Gamma_n = \Delta_{\xi(n)}$이라 하자. 그러면 $\Gamma \vdash_{\mathcal{T}} M : A$인 것은 정확히 $\Delta \vdash_{\mathcal{T}} \operatorname{ren}_\xi(M) : A$일 때이다. 특히 다음이 성립한다.
   - (i) (맥락 바꾸기) 모든 $n \in \operatorname{FV}(M)$에서 $n < \operatorname{len}(\Gamma)$, $n < \operatorname{len}(\Delta)$, $\Gamma_n = \Delta_n$이면, $\Gamma \vdash_{\mathcal{T}} M : A$인 것은 정확히 $\Delta \vdash_{\mathcal{T}} M : A$일 때이다.
   - (ii) (약화) $\Gamma \vdash_{\mathcal{T}} M : A$이면 $\Gamma \frown \Delta \vdash_{\mathcal{T}} M : A$이다. $M$이 닫힌 항이면, $\Gamma \vdash_{\mathcal{T}} M : A$인 것은 정확히 $\varepsilon \vdash_{\mathcal{T}} M : A$일 때이다.
   - (iii) (밀기) $\Gamma \vdash_{\mathcal{T}} M : A$인 것은 정확히 $B \cdot \Gamma \vdash_{\mathcal{T}} \operatorname{ren}_{\mathsf{s}}(M) : A$일 때이다.
3. (대입) $\Gamma \vdash_{\mathcal{T}} M : A$이고, 대입 $\sigma$가 모든 $n \in \operatorname{FV}(M)$에서 $\Delta \vdash_{\mathcal{T}} \sigma(n) : \Gamma_n$을 만족하면, $\Delta \vdash_{\mathcal{T}} \operatorname{sub}_\sigma(M) : A$이다. 특히 $B \cdot \Gamma \vdash_{\mathcal{T}} M : A$이고 $\Gamma \vdash_{\mathcal{T}} N : B$이면 $\Gamma \vdash_{\mathcal{T}} M[N] : A$이다.
4. (이름을 쓴 꼴) $x = v_n$이고 $n < \operatorname{len}(\Gamma)$라 하자. $\Gamma \vdash_{\mathcal{T}} \lambda x.M : \Gamma_n \to A$인 것은 정확히 $\Gamma \vdash_{\mathcal{T}} M : A$일 때이다. $\Gamma \vdash_{\mathcal{T}} M : A$이고 $\Gamma \vdash_{\mathcal{T}} N : \Gamma_n$이면 $\Gamma \vdash_{\mathcal{T}} M[N/x] : A$이다.
5. (자기 적용) 모든 수 $n$에서 $v_nv_n$은 유형을 갖지 않는다. 곧 $\Gamma \vdash_{\mathcal{T}} v_nv_n : A$인 $\Gamma$와 $A$는 없다. 따라서 $\lambda(v_0v_0)$과 $\boldsymbol{\Omega}$도 유형을 갖지 않는다.
:::

:::english
Types, arrow types, contexts $\Gamma$, $\Gamma_n$, $A \cdot \Gamma$, assignments $\mathcal{T}$ of types to constants, $\Gamma \vdash_{\mathcal{T}} M : A$ and $B_1 \to \cdots \to B_k \to A$ are as in "simple types"; length and concatenation are as in "string of symbols". Numbers, variables $v_n$, constants $\mathsf{c}_n$ and lambda terms are as in "lambda term"; renamings $\xi$, $\mathsf{s}$, $\operatorname{ren}_\xi$, substitutions $\sigma$, $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ is as in "free variables of a lambda term"; $\lambda x.M$ and $M[N/x]$ are as in "named abstraction"; $\boldsymbol{\Omega}$ is as in "beta reduction". Below, $\mathcal{T}$ is an assignment of types to constants, $\Gamma$, $\Delta$ are contexts, $A$, $B$, $C$, with or without subscripts, are types, $M$, $N$, $H$ are terms and $n$, $k$ are numbers.

1. (Generation)
   - (i) $\Gamma \vdash_{\mathcal{T}} v_n : A$ exactly when $n < \operatorname{len}(\Gamma)$ and $A = \Gamma_n$.
   - (ii) $\Gamma \vdash_{\mathcal{T}} \mathsf{c}_n : A$ exactly when $A \in \mathcal{T}(n)$.
   - (iii) $\Gamma \vdash_{\mathcal{T}} \lambda M : A$ exactly when there are types $B$, $C$ with $A = (B \to C)$ and $B \cdot \Gamma \vdash_{\mathcal{T}} M : C$.
   - (iv) $\Gamma \vdash_{\mathcal{T}} MN : A$ exactly when there is a type $B$ with $\Gamma \vdash_{\mathcal{T}} M : B \to A$ and $\Gamma \vdash_{\mathcal{T}} N : B$.
   - (v) $\Gamma \vdash_{\mathcal{T}} HN_1 \cdots N_k : A$ exactly when there are types $B_1, \dots, B_k$ with $\Gamma \vdash_{\mathcal{T}} H : B_1 \to \cdots \to B_k \to A$ and $\Gamma \vdash_{\mathcal{T}} N_i : B_i$ for every $i$ with $1 \le i \le k$.

   In particular, if $MN$ is typable, then so are $M$ and $N$, and if $\lambda M$ is typable, then so is $M$.
2. (Renaming) Let $\xi$ be a renaming and suppose that $n < \operatorname{len}(\Gamma)$, $\xi(n) < \operatorname{len}(\Delta)$ and $\Gamma_n = \Delta_{\xi(n)}$ for every $n \in \operatorname{FV}(M)$. Then $\Gamma \vdash_{\mathcal{T}} M : A$ exactly when $\Delta \vdash_{\mathcal{T}} \operatorname{ren}_\xi(M) : A$. In particular, the following hold.
   - (i) (Change of context) If $n < \operatorname{len}(\Gamma)$, $n < \operatorname{len}(\Delta)$ and $\Gamma_n = \Delta_n$ for every $n \in \operatorname{FV}(M)$, then $\Gamma \vdash_{\mathcal{T}} M : A$ exactly when $\Delta \vdash_{\mathcal{T}} M : A$.
   - (ii) (Weakening) If $\Gamma \vdash_{\mathcal{T}} M : A$, then $\Gamma \frown \Delta \vdash_{\mathcal{T}} M : A$. If $M$ is closed, then $\Gamma \vdash_{\mathcal{T}} M : A$ exactly when $\varepsilon \vdash_{\mathcal{T}} M : A$.
   - (iii) (Shifting) $\Gamma \vdash_{\mathcal{T}} M : A$ exactly when $B \cdot \Gamma \vdash_{\mathcal{T}} \operatorname{ren}_{\mathsf{s}}(M) : A$.
3. (Substitution) If $\Gamma \vdash_{\mathcal{T}} M : A$ and the substitution $\sigma$ satisfies $\Delta \vdash_{\mathcal{T}} \sigma(n) : \Gamma_n$ for every $n \in \operatorname{FV}(M)$, then $\Delta \vdash_{\mathcal{T}} \operatorname{sub}_\sigma(M) : A$. In particular, if $B \cdot \Gamma \vdash_{\mathcal{T}} M : A$ and $\Gamma \vdash_{\mathcal{T}} N : B$, then $\Gamma \vdash_{\mathcal{T}} M[N] : A$.
4. (Named form) Let $x = v_n$ with $n < \operatorname{len}(\Gamma)$. Then $\Gamma \vdash_{\mathcal{T}} \lambda x.M : \Gamma_n \to A$ exactly when $\Gamma \vdash_{\mathcal{T}} M : A$. If $\Gamma \vdash_{\mathcal{T}} M : A$ and $\Gamma \vdash_{\mathcal{T}} N : \Gamma_n$, then $\Gamma \vdash_{\mathcal{T}} M[N/x] : A$.
5. (Self-application) For every number $n$ the term $v_nv_n$ is not typable, that is, there are no $\Gamma$ and $A$ with $\Gamma \vdash_{\mathcal{T}} v_nv_n : A$. Hence $\lambda(v_0v_0)$ and $\boldsymbol{\Omega}$ are not typable either.
:::

## 직관

영수증을 보고 무엇을 샀는지 되짚을 수 있는 것은 물건마다 찍히는 줄이 다르기 때문입니다. 유형 규칙도 그렇습니다. 항이 변수이면 변수의 규칙, 적용이면 적용의 규칙만 그 항을 결론에 둘 수 있습니다. 그래서 $\Gamma \vdash_{\mathcal{T}} M : A$라는 결과만 보고도 바로 앞 단계를 적을 수 있습니다. (1)이 이 되읽기이고, 이 단원에서 유형을 다루는 증명은 (1)을 거듭 씁니다.

되읽어도 정해지지 않는 것이 하나 있습니다. 적용 $MN : A$에서 가운데 유형 $B$를 결론에서 읽어 낼 수 없으므로, "어떤 $B$가 있다"고만 말할 수 있습니다. 추상화에서는 $B$가 결론의 유형에 들어 있어 이런 일이 없습니다.

(2)는 맥락에서 항이 실제로 쓰는 자리만 중요하다는 뜻입니다. 쓰지 않는 변수의 유형을 바꾸거나 맥락 뒤에 유형을 덧붙여도 항의 유형은 그대로입니다. 앞에 끼워 넣을 때만 번호가 밀리므로 항도 함께 밀어 줍니다. (3)은 $B$ 모양의 구멍에 $B$ 모양의 부품을 끼우면 전체의 모양이 그대로라는 말이고, 다음 항목에서 축약이 유형을 지킨다는 것의 핵심이 됩니다.

(5)는 길이로 봅니다. $v_n$을 자기 자신에 적용하려면 $v_n$의 유형이 $B \to A$이면서 동시에 $B$여야 하는데, $B \to A$는 $B$보다 깁니다.

## 증명

:::idea
항의 꼴이 유일하게 읽히고 논리식도 유일하게 읽히므로 규칙을 거꾸로 읽을 수 있습니다. 나머지는 항에 대한 귀납법이고, 맥락과 이름 바꾸기와 대입을 한꺼번에 움직이게 두는 것이 요령입니다.
:::

:::hint
(2)와 (3)에서 귀납 가정은 모든 $\Gamma$, $\Delta$, $\xi$(또는 $\sigma$), $A$에 대한 것이어야 합니다. $\lambda M$에서는 $B \cdot \Gamma$, $B \cdot \Delta$와 $\xi{\uparrow}$에 귀납 가정을 씁니다.
:::

:::hint
(3)의 $\lambda M$에서 $\sigma{\uparrow}(n + 1) = \operatorname{ren}_{\mathsf{s}}(\sigma(n))$의 유형은 (2)의 (iii)이 알려 줍니다.
:::

:::proof
단순 유형의 진술을 "유형의 (1)"처럼 인용한다. 아래첨자 $\mathcal{T}$를 생략하고 $\vdash$로 쓴다.

**(1)** (i)–(iv)에서 오른쪽 조건이 성립하면 유형의 (1)에 의해 왼쪽이 성립한다. 거꾸로 왼쪽이 성립한다고 하자. [[closure-under-operations|닫힘]]의 (5)에 의해 그 판단은 $B_{\mathcal{T}}$의 원소이거나, 전제가 모두 성립하는 $R_{\to}$의 규칙의 결론이다. $B_{\mathcal{T}}$의 판단의 항은 변수이거나 상수이고, 첫째 꼴의 규칙의 결론의 항은 추상화, 둘째 꼴의 것은 적용이다. 람다 항의 (2)에 의해 항은 이 넷 가운데 정확히 하나이고 성분이 하나로 정해진다. 따라서 $v_n$이면 $A = \Gamma_n$이고 $n < \operatorname{len}(\Gamma)$, $\mathsf{c}_n$이면 $A \in \mathcal{T}(n)$이다. $\lambda M$이면 전제가 $B \cdot \Gamma \vdash M : C$이고 $A = (B \to C)$인 규칙의 결론이다. $MN$이면 전제가 $\Gamma \vdash M : B \to A$, $\Gamma \vdash N : B$인 규칙의 결론이다.

(v)는 $k$에 대한 [[mathematical-induction|귀납법]]으로 모든 $A$에서 보인다. $k = 0$이면 양쪽이 같은 말이다. $k$에서 성립한다고 하자. (iv)에 의해 $\Gamma \vdash (HN_1 \cdots N_k)N_{k+1} : A$인 것은 정확히 $\Gamma \vdash HN_1 \cdots N_k : B_{k+1} \to A$이고 $\Gamma \vdash N_{k+1} : B_{k+1}$인 $B_{k+1}$이 있을 때이다. 앞의 것에 유형 $B_{k+1} \to A$로 귀납 가정을 쓰면 $H$의 유형이 $B_1 \to \cdots \to B_k \to (B_{k+1} \to A)$이고, 이것은 $B_1 \to \cdots \to B_{k+1} \to A$이다.

마지막 문장은 (iv)와 (iii)에서 나온다.

**(2)** $M$에 대한 귀납법(람다 항의 (1))으로 모든 $\Gamma$, $\Delta$, $\xi$, $A$에서 보인다.

$M = v_n$이면 가정에서 $n < \operatorname{len}(\Gamma)$, $\xi(n) < \operatorname{len}(\Delta)$이므로, (1)의 (i)에 의해 두 판단은 각각 $A = \Gamma_n$, $A = \Delta_{\xi(n)}$과 같은 말이고 $\Gamma_n = \Delta_{\xi(n)}$이다. $M = \mathsf{c}_n$이면 두 판단이 모두 $A \in \mathcal{T}(n)$과 같은 말이다.

$M = PQ$이면 $\operatorname{FV}(P)$와 $\operatorname{FV}(Q)$가 $\operatorname{FV}(M)$의 부분집합이므로 $P$와 $Q$에서도 가정이 성립한다. 귀납 가정에 의해 각 $B$에서 $\Gamma \vdash P : B \to A$와 $\Delta \vdash \operatorname{ren}_\xi(P) : B \to A$가 같은 말이고, $\Gamma \vdash Q : B$와 $\Delta \vdash \operatorname{ren}_\xi(Q) : B$가 같은 말이다. (1)의 (iv)를 양쪽에 쓴다.

$M = \lambda P$이면, 각 유형 $B$에서 $B \cdot \Gamma$, $B \cdot \Delta$, $\xi{\uparrow}$가 $P$에 대한 가정을 만족한다는 것을 보인다. $0 \in \operatorname{FV}(P)$이면 $0$은 두 맥락의 길이보다 작고 $\xi{\uparrow}(0) = 0$이며 $(B \cdot \Gamma)_0 = B = (B \cdot \Delta)_0$이다. $n + 1 \in \operatorname{FV}(P)$이면 $n \in \operatorname{FV}(\lambda P)$이므로 $n + 1 < \operatorname{len}(B \cdot \Gamma)$, $\xi{\uparrow}(n + 1) = \xi(n) + 1 < \operatorname{len}(B \cdot \Delta)$이고
$$
\begin{aligned}
(B \cdot \Gamma)_{n+1} &= \Gamma_n = \Delta_{\xi(n)} \\
&= (B \cdot \Delta)_{\xi{\uparrow}(n + 1)}
\end{aligned}
$$
이다. 귀납 가정에 의해 모든 $C$에서 $B \cdot \Gamma \vdash P : C$와 $B \cdot \Delta \vdash \operatorname{ren}_{\xi{\uparrow}}(P) : C$가 같은 말이다. $\operatorname{ren}_\xi(\lambda P) = \lambda(\operatorname{ren}_{\xi{\uparrow}}(P))$이므로 (1)의 (iii)을 양쪽에 쓴다.

(i) $\xi(n) = n$인 이름 바꾸기 $\xi$를 쓴다. [[composition-of-substitutions|대입의 합성]]의 (1)에 의해 $\operatorname{ren}_\xi(M) = M$이다.

(ii) $\Gamma \vdash M : A$이면 유형의 (4)에 의해 $n \in \operatorname{FV}(M)$은 $\operatorname{len}(\Gamma)$보다 작고, 그런 $n$에서 $(\Gamma \frown \Delta)_n = \Gamma_n$이다. (i)을 쓴다. $M$이 닫힌 항이면 (i)의 가정은 $\Gamma$와 $\varepsilon$에서 조건 없이 성립한다.

(iii) 모든 $n \in \operatorname{FV}(M)$이 $\operatorname{len}(\Gamma)$보다 작으면, $\mathsf{s}(n) = n + 1 < \operatorname{len}(B \cdot \Gamma)$이고 $(B \cdot \Gamma)_{n+1} = \Gamma_n$이므로 (2)를 쓸 수 있다. $\Gamma \vdash M : A$이면 유형의 (4)에 의해 그렇다. $B \cdot \Gamma \vdash \operatorname{ren}_{\mathsf{s}}(M) : A$이면 유형의 (4)에 의해 $\operatorname{FV}(\operatorname{ren}_{\mathsf{s}}(M))$의 원소가 $\operatorname{len}(\Gamma) + 1$보다 작은데, 자유 변수의 (3)에 의해 $n \in \operatorname{FV}(M)$이면 $n + 1 \in \operatorname{FV}(\operatorname{ren}_{\mathsf{s}}(M))$이므로 역시 그렇다.

**(3)** $M$에 대한 귀납법으로 모든 $\Gamma$, $\Delta$, $\sigma$, $A$에서 보인다. $M = v_n$이면 (1)의 (i)에 의해 $A = \Gamma_n$이고, $\operatorname{sub}_\sigma(v_n) = \sigma(n)$이므로 가정 그대로이다. $M = \mathsf{c}_n$이면 $A \in \mathcal{T}(n)$이고 $\operatorname{sub}_\sigma(\mathsf{c}_n) = \mathsf{c}_n$이다. $M = PQ$이면 (1)의 (iv)의 $B$를 잡는다. $\operatorname{FV}(P)$, $\operatorname{FV}(Q) \subseteq \operatorname{FV}(M)$이므로 귀납 가정에 의해 $\Delta \vdash \operatorname{sub}_\sigma(P) : B \to A$이고 $\Delta \vdash \operatorname{sub}_\sigma(Q) : B$이며, 적용의 규칙을 쓴다.

$M = \lambda P$이면 (1)의 (iii)에 의해 $A = (B \to C)$이고 $B \cdot \Gamma \vdash P : C$이다. $\sigma{\uparrow}$가 $B \cdot \Gamma$와 $B \cdot \Delta$에서 $P$에 대한 가정을 만족한다. $\sigma{\uparrow}(0) = v_0$이고 $B \cdot \Delta \vdash v_0 : B$이다. $n + 1 \in \operatorname{FV}(P)$이면 $n \in \operatorname{FV}(\lambda P)$이므로 $\Delta \vdash \sigma(n) : \Gamma_n$이고, (2)의 (iii)에 의해 $B \cdot \Delta \vdash \operatorname{ren}_{\mathsf{s}}(\sigma(n)) : \Gamma_n$이며 $\Gamma_n = (B \cdot \Gamma)_{n+1}$이다. 귀납 가정에 의해 $B \cdot \Delta \vdash \operatorname{sub}_{\sigma{\uparrow}}(P) : C$이고, 추상화의 규칙에 의해 $\Delta \vdash \lambda(\operatorname{sub}_{\sigma{\uparrow}}(P)) : B \to C$이다.

둘째 문장에서 $M[N] = \operatorname{sub}_{N \cdot v}(M)$이다. $B \cdot \Gamma$에서 $\Gamma$로 가는 대입 $N \cdot v$를 본다. $0$에서 값은 $N$이고 $\Gamma \vdash N : B$이다. $n + 1 \in \operatorname{FV}(M)$이면 유형의 (4)에 의해 $n < \operatorname{len}(\Gamma)$이고, 값 $v_n$에 대해 $\Gamma \vdash v_n : \Gamma_n$이다.

**(4)** $\lambda x.M = \lambda(\operatorname{ren}_{\xi_n}(M))$이고 $\xi_n(n) = 0$, $m \ne n$이면 $\xi_n(m) = m + 1$이다. (1)의 (iii)과 논리식의 [[unique-readability-of-propositional-formulas|유일한 읽기]]의 (5)에 의해 왼쪽 판단은 $\Gamma_n \cdot \Gamma \vdash \operatorname{ren}_{\xi_n}(M) : A$와 같은 말이다. $m < \operatorname{len}(\Gamma)$이면 $\xi_n(m) < \operatorname{len}(\Gamma_n \cdot \Gamma)$이고 $(\Gamma_n \cdot \Gamma)_{\xi_n(m)} = \Gamma_m$이다($m = n$이면 $\Gamma_n$이고, 아니면 $(\Gamma_n \cdot \Gamma)_{m+1}$이다). 그러므로 모든 $m \in \operatorname{FV}(M)$이 $\operatorname{len}(\Gamma)$보다 작으면 (2)에 의해 두 판단이 같은 말이다. 오른쪽 판단이 성립하면 유형의 (4)에 의해 그렇다. 왼쪽 판단이 성립하면 $m \ne n$인 $m \in \operatorname{FV}(M)$에서 $m + 1 \in \operatorname{FV}(\operatorname{ren}_{\xi_n}(M))$이 $\operatorname{len}(\Gamma) + 1$보다 작고, $m = n$은 가정에서 $\operatorname{len}(\Gamma)$보다 작다.

둘째 문장에서 $M[N/x] = \operatorname{sub}_{v[n := N]}(M)$이다. $m \in \operatorname{FV}(M)$이면 $m < \operatorname{len}(\Gamma)$이고, $m = n$이면 $\Gamma \vdash N : \Gamma_n$, $m \ne n$이면 $\Gamma \vdash v_m : \Gamma_m$이다. (3)을 쓴다.

**(5)** $\Gamma \vdash v_nv_n : A$라 하자. (1)의 (iv)와 (i)에 의해 $\Gamma_n = (B \to A)$이고 $\Gamma_n = B$인 $B$가 있다. [[propositional-formula|명제 논리식]]의 (3)에 의해 $\operatorname{len}((B \to A)) = 1 + \operatorname{len}(B) + \operatorname{len}(A) > \operatorname{len}(B)$이므로 모순이다. (1)의 마지막 문장에 의해 $\lambda(v_0v_0)$이 유형을 가지면 $v_0v_0$도 유형을 가지므로 $\lambda(v_0v_0)$은 유형을 갖지 않고, $\boldsymbol{\Omega} = (\lambda(v_0v_0))(\lambda(v_0v_0))$도 그렇다.
:::

## 예시와 반례

:::example[되읽어서 유형을 모두 구하기]
$\varepsilon \vdash \lambda\lambda(v_1(v_1v_0)) : A$라 합시다. (1)의 (iii)을 두 번 쓰면 $A = B \to C \to D$이고, $\Delta = C \cdot (B \cdot \varepsilon)$에서 $\Delta \vdash v_1(v_1v_0) : D$입니다. $\Delta_0 = C$이고 $\Delta_1 = B$이므로, (iv)에 의해 안쪽 적용에서 $B = C \to E$이고 $v_1v_0$의 유형이 $E$입니다. 바깥 적용에서 $B = E \to D$입니다. 두 식을 견주면 $C = E = D$이고 $B = C \to C$입니다. 그러므로 이 항의 유형은 정확히 $(C \to C) \to C \to C$ 꼴입니다.
:::

:::example[가운데 유형은 정해지지 않는다]
$\varepsilon \vdash \mathsf{K}\mathsf{I}\mathsf{I} : p_1 \to p_1$은 (v)로 되읽으면 $\mathsf{K}$의 유형이 $B_1 \to B_2 \to (p_1 \to p_1)$이고 두 $\mathsf{I}$의 유형이 $B_1$, $B_2$입니다. $B_1 = p_1 \to p_1$은 정해지지만 $B_2$는 $C \to C$ 꼴이면 무엇이든 됩니다.
:::

:::counterexample[넣은 항에 유형이 있어도 넣기 전의 항에는 없을 수 있다]
$M = v_0v_0$, $N = \mathsf{I}$이면 $M[N] = \mathsf{I}\mathsf{I}$이고 $\varepsilon \vdash \mathsf{I}\mathsf{I} : p_1 \to p_1$입니다. 두 자리의 $\mathsf{I}$에 다른 유형을 쓸 수 있기 때문입니다. 그러나 (5)에 의해 $M$은 유형을 갖지 않습니다. (3)의 화살표는 거꾸로 가지 않습니다.
:::

:::counterexample[상수는 자기 자신에 적용해도 유형을 가질 수 있다]
$\mathcal{T}(0) = \{p_1,\ p_1 \to p_2\}$이면 (1)의 (ii)와 (iv)에 의해 $\varepsilon \vdash_{\mathcal{T}} \mathsf{c}_0\mathsf{c}_0 : p_2$입니다. 변수는 맥락이 유형을 하나만 주지만 상수는 여럿을 가질 수 있습니다. (5)의 증명은 $v_n$의 유형이 하나라는 것을 씁니다.
:::

## 확인 질문

:::check[$\Gamma \vdash_{\mathcal{T}} \lambda M : A$일 때 $A$가 명제 변수일 수 있는가?]
없습니다. (1)의 (iii)에 의해 $A$는 화살표 유형입니다. 명제 변수는 화살표 유형이 아닙니다.
:::

:::check[$\langle p_1, p_2 \rangle \vdash v_0 : p_1$에서 맥락을 $\langle p_1 \rangle$이나 $\langle p_1, p_3, p_3 \rangle$으로 바꾸어도 되는가?]
됩니다. $\operatorname{FV}(v_0) = \{0\}$이므로 (2)의 (i)에 의해 $0$번 자리의 유형만 같으면 됩니다. $\langle p_2, p_1 \rangle$으로 바꾸면 $v_0$의 유형은 $p_2$가 되므로 안 됩니다.
:::
