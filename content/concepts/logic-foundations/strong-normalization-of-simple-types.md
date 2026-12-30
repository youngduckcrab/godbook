---
title: 단순 유형의 강정규화
title_en: Strong Normalization of Simple Types
aliases: [강정규화 정리, 단순 유형 람다 계산의 강정규화, 기본 보조정리, strong normalization theorem, weak normalization theorem, fundamental lemma]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 유형을 갖는 람다 항은 어떤 순서로 베타 축약해도 정해진 걸음 수 안에 끝난다. 유형을 갖는 항의 변수 자리에 테이트 집합의 항을 넣으면 결과가 그 유형의 테이트 집합에 든다는 기본 보조정리로 증명한다. 따라서 유형을 갖는 항은 베타 정규형을 정확히 하나 갖고, 두 항이 베타 동치인지는 정규형을 견주어 알 수 있다.
requires: [simply-typed-lambda-terms, generation-and-substitution-for-typing, subject-reduction, strongly-normalizing-term, tait-reducibility-sets, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, beta-reduction, beta-normal-form, church-rosser-theorem, strong-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "7.2절 Weak and strong normalization in typed lambda calculus, Theorem 7.1, 7.2, p.72–73"
    checked: original
    note: "출처는 쌍과 단위 유형이 있는 계산에서 두 정리를 진술하고 증명은 다른 책에 맡긴다. 이 항목의 계산에는 쌍이 없고 상수가 있다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/StrongNorm.lean:94–120"
    checked: original
    note: "soundness 가 (2), strong_norm 이 (3)에 해당한다. 출처는 추상화의 경우를 레덱스를 바꾸기 전으로 돌아가는 닫힘 조건으로 처리하고, 이 항목은 그 자리에 축약 높이의 합에 대한 귀납법으로 증명한 (1)을 쓴다."
  - ref: open-logic-project-text
    loc: "Normalization 절, 정규형에 닿는다는 정리와 그 증명, content/proof-theory/propositions-as-types/normalization.tex:127–157; 강정규화와 정규형의 유일성에 관한 문단, 171–195"
    checked: original
    note: "출처는 증명 항이 모두 정규형에 닿는다는 것을 레덱스의 계수(cut rank)에 대한 귀납법으로 증명하고, 어느 길로 축약해도 끝난다는 강정규화는 증명 없이 설명한다. 이 항목은 강정규화를 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유형, 맥락 $\Gamma$, 상수의 유형 배정 $\mathcal{T}$, $\Gamma \vdash_{\mathcal{T}} M : A$, "유형을 갖는다"는 [[simply-typed-lambda-terms|단순 유형]]의 것이고, $\mathrm{RED}_A$는 [[tait-reducibility-sets|테이트 집합]]의 것이다. $\mathrm{SN}$은 [[strongly-normalizing-term|강정규화하는 항]]의 것, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것이다. $\operatorname{sub}_\sigma$와 $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이고 $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이다. $A$, $B$는 유형, $L$, $M$, $N$은 [[lambda-term|람다 항]]이다.

1. (추상화 보조정리) 모든 $N \in \mathrm{RED}_A$에서 $L[N] \in \mathrm{RED}_B$이면 $\lambda L \in \mathrm{RED}_{A \to B}$이다.
2. (기본 보조정리) $\Gamma \vdash_{\mathcal{T}} M : A$이고, 대입 $\sigma$가 모든 $n \in \operatorname{FV}(M)$에서 $\sigma(n) \in \mathrm{RED}_{\Gamma_n}$을 만족하면 $\operatorname{sub}_\sigma(M) \in \mathrm{RED}_A$이다.
3. (강정규화 정리) $\Gamma \vdash_{\mathcal{T}} M : A$이면 $M \in \mathrm{RED}_A$이다. 따라서 $M \in \mathrm{SN}$이다. 곧 유형을 갖는 항은 모두 강정규화한다.
4. (정규형) $\Gamma \vdash_{\mathcal{T}} M : A$이면 $M$은 베타 정규형을 정확히 하나 갖고, 그것도 $\Gamma$에서 유형 $A$를 갖는다.
5. (베타 동치) $M$과 $N$이 각각 유형을 가지면, $M =_\beta N$인 것은 정확히 $M$의 베타 정규형과 $N$의 베타 정규형이 같을 때이다.
:::

:::english
Types, contexts $\Gamma$, assignments $\mathcal{T}$ of types to constants, $\Gamma \vdash_{\mathcal{T}} M : A$ and "typable" are as in "simple types", and $\mathrm{RED}_A$ is as in "Tait's reducibility sets". $\mathrm{SN}$ is as in "strongly normalizing term", $=_\beta$ is as in "beta reduction", and beta normal forms are as in "beta normal form". $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution", and $\operatorname{FV}$ is as in "free variables of a lambda term". $A$, $B$ are types and $L$, $M$, $N$ are lambda terms.

1. (Abstraction lemma) If $L[N] \in \mathrm{RED}_B$ for all $N \in \mathrm{RED}_A$, then $\lambda L \in \mathrm{RED}_{A \to B}$.
2. (Fundamental lemma) If $\Gamma \vdash_{\mathcal{T}} M : A$ and the substitution $\sigma$ satisfies $\sigma(n) \in \mathrm{RED}_{\Gamma_n}$ for every $n \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) \in \mathrm{RED}_A$.
3. (**Strong normalization theorem**) If $\Gamma \vdash_{\mathcal{T}} M : A$, then $M \in \mathrm{RED}_A$. Hence $M \in \mathrm{SN}$; that is, every typable term is strongly normalizing.
4. (Normal forms) If $\Gamma \vdash_{\mathcal{T}} M : A$, then $M$ has exactly one beta normal form, and it also has type $A$ in $\Gamma$.
5. (Beta equivalence) If $M$ and $N$ are each typable, then $M =_\beta N$ exactly when the beta normal form of $M$ and the beta normal form of $N$ are equal.
:::

## 직관

$\boldsymbol{\Omega}$가 끝나지 않는 것은 $\lambda(v_0v_0)$이 자기 자신을 인수로 받기 때문입니다. 유형은 이런 연결을 막습니다. 함수의 유형 $B \to A$는 인수의 유형 $B$보다 길기 때문에 변수 하나가 함수이면서 자기의 인수일 수 없습니다. 이 정리는 그렇게 막고 나면 끝나지 않는 계산이 하나도 남지 않는다고 말합니다.

레덱스를 하나 바꿀 때마다 항이 작아진다면 증명은 쉬울 것입니다. 실제로는 인수가 복사되어 항이 커지고 레덱스의 수도 늘 수 있습니다. 그래서 줄어드는 양을 바로 찾는 대신, 앞 항목의 테이트 집합으로 더 강한 주장을 합니다. 유형 $A$를 갖는 항은 $\mathrm{RED}_A$에 듭니다.

항에 대한 귀납법으로 이것을 증명할 때, 적용은 정의 그대로이고 어려움은 추상화로 옮겨 갑니다. $\lambda P$가 테이트 집합에 드는지 알려면 $P$의 $0$번 자리에 여러 항을 넣어 본 결과를 알아야 합니다. 그래서 $P$ 하나가 아니라 "$P$의 변수 자리에 테이트 집합의 항을 넣은 모든 결과"에 대해 주장합니다. 이것이 (2)입니다. 끝으로 변수 자리에 변수 자신을 넣으면 원래 항이 나옵니다. 변수가 모든 테이트 집합에 들기 때문에 이렇게 할 수 있습니다.

이 정리의 대가도 있습니다. 유형을 갖는 항으로는 끝나지 않는 계산을 적을 수 없습니다. 끝날지 알 수 없는 탐색을 하려면 이 체계 밖으로 나가야 합니다.

## 증명

:::idea
"강정규화한다"보다 강한 "그 유형의 테이트 집합에 든다"를, 변수 자리에 테이트 집합의 항을 넣은 모든 항에 대해 항에 대한 귀납법으로 증명합니다.
:::

:::hint
(1)에서는 $(\lambda L)N$에서 나가는 걸음을 모두 적습니다. 중립 항이므로 그 결과가 모두 $\mathrm{RED}_B$에 드는지만 보면 됩니다. $h(L) + h(N)$이 줄어드는지 살핍니다.
:::

:::hint
(2)의 $\lambda P$에서는 $\operatorname{sub}_{\sigma{\uparrow}}(P)[N] = \operatorname{sub}_{N \cdot \sigma}(P)$를 씁니다. $N \cdot \sigma$에 귀납 가정을 쓸 수 있습니다.
:::

:::proof
테이트 집합의 진술을 "테이트의 (3)", 강정규화하는 항의 진술을 "강정규화의 (7)", 베타 축약의 진술을 "베타의 (1)", [[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 진술을 "되읽기의 (1)"처럼 인용한다. $h$는 $\to_\beta$에 대한 축약 높이이다.

**(1)** 모든 $N \in \mathrm{RED}_A$에서 $L[N] \in \mathrm{RED}_B$인 항 $L$ 전체의 집합을 $\mathcal{L}$이라 하자. 다음 두 가지가 성립한다.

*$\mathcal{L} \subseteq \mathrm{SN}$이다.* $L \in \mathcal{L}$이라 하자. 테이트의 (4)에 의해 $v_0 \in \mathrm{RED}_A$이므로 $L[v_0] \in \mathrm{RED}_B$이고, 테이트의 (1)에 의해 $L[v_0] \in \mathrm{SN}$이다. 강정규화의 (7)의 (v)에 의해 $L \in \mathrm{SN}$이다.

*$L \in \mathcal{L}$이고 $L \to_\beta L'$이면 $L' \in \mathcal{L}$이다.* $N \in \mathrm{RED}_A$이면 베타의 (4)의 (i)에 의해 $L[N] \to_\beta L'[N]$이고, 테이트의 (2)에 의해 $L'[N] \in \mathrm{RED}_B$이다.

이제 모든 $L \in \mathcal{L}$과 $N \in \mathrm{RED}_A$에서 $(\lambda L)N \in \mathrm{RED}_B$임을 보인다. 그러면 테이트 집합의 정의에 의해 $\lambda L \in \mathrm{RED}_{A \to B}$이다. $L$과 $N$은 $\mathrm{SN}$의 원소이므로(뒤의 것은 테이트의 (1)) 수 $h(L) + h(N)$이 있고, 이 수에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 이 수가 더 작은 모든 쌍에서 성립한다고 하자. $(\lambda L)N$은 적용이므로 중립 항이다. $(\lambda L)N \to_\beta P$이면 베타의 (1)에 의해 다음 가운데 하나이다.
- $P = QN$이고 $\lambda L \to_\beta Q$이다. 다시 베타의 (1)에 의해 $Q = \lambda L'$이고 $L \to_\beta L'$이다. $L' \in \mathcal{L}$이고 강정규화의 (1)에 의해 $h(L') < h(L)$이므로, 귀납 가정에 의해 $P = (\lambda L')N \in \mathrm{RED}_B$이다.
- $P = (\lambda L)N'$이고 $N \to_\beta N'$이다. 테이트의 (2)에 의해 $N' \in \mathrm{RED}_A$이고 $h(N') < h(N)$이므로, 귀납 가정에 의해 $P \in \mathrm{RED}_B$이다.
- $P = L[N]$이다. 추상화의 본체는 하나로 정해지기 때문이다(람다 항의 (2)). $L \in \mathcal{L}$이므로 $P \in \mathrm{RED}_B$이다.

그러므로 테이트의 (3)에 의해 $(\lambda L)N \in \mathrm{RED}_B$이다. $h(L) + h(N) = 0$이면 앞의 두 경우가 없으므로 귀납 가정이 쓰이지 않는다.

**(2)** $M$에 대한 귀납법(람다 항의 (1))으로 모든 $\Gamma$, $A$, $\sigma$에서 보인다.

$M = v_n$이면 되읽기의 (1)의 (i)에 의해 $A = \Gamma_n$이고 $\operatorname{sub}_\sigma(v_n) = \sigma(n) \in \mathrm{RED}_{\Gamma_n}$이다. $M = \mathsf{c}_n$이면 $\operatorname{sub}_\sigma(\mathsf{c}_n) = \mathsf{c}_n$이고 테이트의 (4)에 의해 이것은 $\mathrm{RED}_A$의 원소이다.

$M = PQ$이면 되읽기의 (1)의 (iv)에 의해 $\Gamma \vdash_{\mathcal{T}} P : B \to A$이고 $\Gamma \vdash_{\mathcal{T}} Q : B$인 $B$가 있다. $\operatorname{FV}(P)$와 $\operatorname{FV}(Q)$는 $\operatorname{FV}(M)$의 부분집합이므로 귀납 가정에 의해 $\operatorname{sub}_\sigma(P) \in \mathrm{RED}_{B \to A}$이고 $\operatorname{sub}_\sigma(Q) \in \mathrm{RED}_B$이다. 테이트 집합의 정의에 의해 $\operatorname{sub}_\sigma(PQ) = \operatorname{sub}_\sigma(P)\operatorname{sub}_\sigma(Q) \in \mathrm{RED}_A$이다.

$M = \lambda P$이면 되읽기의 (1)의 (iii)에 의해 $A = (B \to C)$이고 $B \cdot \Gamma \vdash_{\mathcal{T}} P : C$인 $B$, $C$가 있다. $N \in \mathrm{RED}_B$라 하자. 대입 $N \cdot \sigma$는 맥락 $B \cdot \Gamma$와 항 $P$에서 가정을 만족한다. $0$에서 값이 $N \in \mathrm{RED}_B$이고 $(B \cdot \Gamma)_0 = B$이며, $n + 1 \in \operatorname{FV}(P)$이면 $n \in \operatorname{FV}(\lambda P)$이므로 값 $\sigma(n)$이 $\mathrm{RED}_{\Gamma_n}$의 원소이고 $\Gamma_n = (B \cdot \Gamma)_{n+1}$이다. 귀납 가정과 [[composition-of-substitutions|대입의 합성]]의 (7)에 의해
$$
\operatorname{sub}_{\sigma{\uparrow}}(P)[N] = \operatorname{sub}_{N \cdot \sigma}(P) \in \mathrm{RED}_C
$$
이다. 이것이 모든 $N \in \mathrm{RED}_B$에서 성립하므로 $L = \operatorname{sub}_{\sigma{\uparrow}}(P)$에 (1)을 쓰면 $\operatorname{sub}_\sigma(\lambda P) = \lambda L \in \mathrm{RED}_{B \to C}$이다.

**(3)** $n$에서 값이 $v_n$인 대입 $v$를 (2)에 넣는다. 테이트의 (4)에 의해 $v_n \in \mathrm{RED}_{\Gamma_n}$이고, 대입의 합성의 (1)에 의해 $\operatorname{sub}_v(M) = M$이다. 따라서 $M \in \mathrm{RED}_A$이고, 테이트의 (1)에 의해 $M \in \mathrm{SN}$이다.

**(4)** (3)과 강정규화의 (7)의 (ii)에 의해 베타 정규형이 정확히 하나 있다. [[subject-reduction|주어 축약]]의 (1)에 의해 그것도 $\Gamma$에서 유형 $A$를 갖는다.

**(5)** $M$, $N$의 베타 정규형을 $M'$, $N'$이라 하자. $M =_\beta M'$이고 $N =_\beta N'$이므로 $M' = N'$이면 $M =_\beta N$이다. 거꾸로 $M =_\beta N$이면 $M' =_\beta N'$이고 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M' = N'$이다.
:::

## 예시와 반례

:::example[두 항이 베타 동치인지 끝까지 줄여서 알아보기]
$M = \mathsf{S}\mathsf{K}\mathsf{K}$와 $\mathsf{I}$를 견줍니다. $B = p_1 \to p_1$로 두면 $\mathsf{S}$는 유형 $(p_1 \to B \to p_1) \to (p_1 \to B) \to p_1 \to p_1$을 갖고, 두 $\mathsf{K}$는 각각 유형 $p_1 \to B \to p_1$과 $p_1 \to p_1 \to p_1$, 곧 $p_1 \to B$를 가지므로 $\varepsilon \vdash M : p_1 \to p_1$입니다. (4)에 의해 어떤 순서로 줄여도 하나의 정규형에 닿습니다. $M \twoheadrightarrow_\beta \lambda(\mathsf{K}v_0(\mathsf{K}v_0)) \twoheadrightarrow_\beta \lambda v_0 = \mathsf{I}$이므로 (5)에 의해 둘은 베타 동치입니다.
:::

:::example[축약하면 항이 길어질 수 있다]
맥락 $\Gamma = \langle p_1 \to p_1 \to p_1 \to p_1,\ p_1 \to p_1,\ p_1 \rangle$에서 $P = v_1(v_1(v_1v_2))$는 유형 $p_1$을 갖습니다. $(\lambda(v_1v_0v_0v_0))P \to_\beta v_0PPP$이고 두 항 모두 유형 $p_1$을 갖습니다. $|P| = 7$이므로 앞의 항의 길이는 $16$, 뒤의 항의 길이는 $25$입니다. 유형을 갖는 항에서도 항의 길이는 축약할 때 줄어드는 양이 아닙니다.
:::

:::example[상수가 자기 자신에 적용되어도 정리가 성립한다]
$\mathcal{T}(0) = \{p_1,\ p_1 \to p_1\}$이면 $\varepsilon \vdash_{\mathcal{T}} \mathsf{c}_0\mathsf{c}_0 : p_1$입니다. (3)은 상수에 유형을 어떻게 정해 주어도 성립합니다. 상수가 머리에 있으면 인수를 받아도 새 레덱스가 생기지 않기 때문입니다.
:::

:::counterexample[강정규화하는 두 항을 적용한 항은 강정규화하지 않을 수 있다]
$\lambda(v_0v_0)$은 $\mathrm{SN}$의 원소이지만 $\boldsymbol{\Omega}$는 아닙니다. (3)의 증명에서 "$\mathrm{SN}$의 원소이다"만으로 귀납법을 쓰면 적용의 경우가 증명되지 않는 까닭입니다. 두 항이 $\Gamma$에서 유형 $B \to A$와 $B$를 가지면 적용한 항도 유형을 가지므로 이런 일이 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 유형이 하나로 정해진다는 사실을 쓰는가?]
쓰지 않습니다. 되읽기에서 나온 유형 $B$를 하나 잡아 그 유형의 테이트 집합에 귀납 가정을 쓰면 됩니다. 항의 유형이 여럿이면 (3)에 의해 그 유형들의 테이트 집합 모두에 듭니다.
:::

:::check[$\lambda(v_0v_0)$은 유형을 갖지 않는다. 그래도 이 항이 드는 화살표 유형의 테이트 집합이 있는가?]
있습니다. $N \in \mathrm{RED}_{p_1 \to p_1}$이면 $N \in \mathrm{SN} = \mathrm{RED}_{p_1}$이므로 $NN \in \mathrm{RED}_{p_1}$입니다. $(v_0v_0)[N] = NN$이므로 (1)에 의해 $\lambda(v_0v_0) \in \mathrm{RED}_{(p_1 \to p_1) \to p_1}$입니다. (3)은 유형을 가지면 테이트 집합에 든다고 말할 뿐, 거꾸로는 말하지 않습니다.
:::
