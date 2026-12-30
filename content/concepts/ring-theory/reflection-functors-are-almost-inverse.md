---
title: 두 반사 함자의 합성
title_en: Composites of the Two Reflection Functors
aliases: [반사 함자는 거의 서로 역이다, 반사 함자의 합성과 단순표현, 싱크의 단순표현 떼어 내기, composition of reflection functors, reflection functors are almost inverse, splitting off the simple at a sink]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 싱크에서 반사하고 같은 꼭짓점에서 되돌려 반사하면 처음의 표현 안에 들어가는 표현을 얻고, 모자라는 부분은 그 꼭짓점의 단순표현을 몇 번 더한 것이다. 모자라는 부분이 없는 것은 들어오는 사상을 더한 사상이 전사인 것과 같고, 차원벡터가 꼭짓점의 반사로 옮겨지는 것과도 같다. 소스에서도 단사로 바꾸어 같은 일이 일어난다.
requires: [field, rank-nullity-over-a-field, basis-extension-over-a-field, homomorphism-of-left-modules, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, direct-sum-of-quiver-representations, reflections-on-dimension-vectors, reflection-functor]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.3 Reflection functors, (3), (4), p.9; Lemma 3.3.2 와 그 다음 문단, p.10"
    checked: original
    note: "출처는 두 사상 S_i^- S_i^+ X → X, X → S_i^+ S_i^- X 를 정의하고, Lemma 3.3.2 의 (2)에서 X 가 첫째 사상의 상에 해당하는 것과 그 여핵의 직합이며, 둘째 사상의 핵과 S_i^+ S_i^- X 의 직합이라는 것을 보인다. 그 다음 문단이 여핵과 핵이 S(i) 의 직합이라고 적는다. 출처는 싱크 쪽만 증명하고 소스 쪽은 비슷하다고 적는다. 이 항목은 두 쪽을 모두 적고, 조건들이 서로 같다는 것을 (4)와 (5)로 모았다. 출처의 Lemma 3.3.3 은 직기약 표현에 대한 비슷한 목록이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Proposition 5.28 의 증명, p.91; Proposition 5.29, p.91–92; Example 5.38, p.96"
    checked: original
    note: "Proposition 5.28 의 증명은 상의 여공간을 잡아 표현을 둘로 나눈다. (3)의 증명과 같은 방법이다. Proposition 5.29 는 사상이 전사이거나 단사일 때 두 함자의 합성이 V 를 돌려준다는 것이고, 출처는 첫째 진술만, 그것도 꼭짓점 i 의 공간이 같다는 것만 확인한다고 밝힌다. 이 항목은 화살표의 사상까지 확인한다. 예시 '차원만 세어 판정하기'의 차원벡터 (1, 1, 1, 2) 는 Example 5.38 이 만드는 표현의 차원벡터이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "3 Reflection functors, Proposition 3.1 의 (4), (5), p.7–8"
    checked: original
    note: "출처는 R_i^- R_i^+ V 가 V 의 직기약인 직합인자 가운데 S_i 와 동형이 아닌 것들의 직합과 동형이라는 것과, 싱크의 함자의 상이 S_i' 을 직합인자로 갖지 않는 표현 전체라는 것을 적는다. (4)와 확인 질문 '싱크에서 반사하고, 되돌리고, 다시 반사하면 처음 반사한 것과 같을까요?'가 같은 내용을 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q$는 [[quiver|퀴버]]이며 $i$는 $Q$의 꼭짓점이다. 표현, 사상, 차원벡터, $\mathsf{S}_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, 부분표현과 상, 핵은 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 것, 직합 $V \oplus W$, $V^m$은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 것이다. 싱크, 소스, $\sigma_iQ$, $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $V_i^{\mathrm{in}}$, $V_i^{\mathrm{out}}$, $\xi_{V,i}$, $\zeta_{V,i}$, $\iota_a$, 반사 함자 $\mathcal{R}_i^+$, $\mathcal{R}_i^-$는 [[reflection-functor|반사 함자]]의 것이다. $V$, $W$는 $Q$의 표현이다.

$i$가 $Q$의 싱크이면 $\sigma_iQ$의 소스이고 $\sigma_i(\sigma_iQ) = Q$이므로 $\mathcal{R}_i^-\mathcal{R}_i^+V$는 $Q$의 표현이다. $i$가 $Q$의 소스이면 $\sigma_iQ$의 싱크이고 $\mathcal{R}_i^+\mathcal{R}_i^-V$는 $Q$의 표현이다. 다음이 성립한다.

1. (싱크) $i$가 $Q$의 싱크라 하자.
   - (i) $U = \mathcal{R}_i^+V$이면 $U_i^{\mathrm{out}} = V_i^{\mathrm{in}}$이고 $\zeta_{U,i} : \operatorname{Ker} \xi_{V,i} \to V_i^{\mathrm{in}}$은 포함 함수이다. 따라서 $\zeta_{U,i}$는 단사이고 $(\mathcal{R}_i^-\mathcal{R}_i^+V)_i = V_i^{\mathrm{in}}/\operatorname{Ker} \xi_{V,i}$이다.
   - (ii) $j \ne i$에서 항등함수이고 $i$에서 $x + \operatorname{Ker} \xi_{V,i}$를 $\xi_{V,i}(x)$로 보내는 묶음을 $\kappa_V$라 하면, $\kappa_V : \mathcal{R}_i^-\mathcal{R}_i^+V \to V$는 단사인 사상이다. 그 상은 $i$에서 $\operatorname{Ran} \xi_{V,i}$, $j \ne i$에서 $V_j$이다. $\kappa_V$가 동형사상인 것은 정확히 $\xi_{V,i}$가 전사일 때이다. $f : V \to W$가 사상이면 $f \circ \kappa_V = \kappa_W \circ \mathcal{R}_i^-\mathcal{R}_i^+f$이다.
2. (소스) $i$가 $Q$의 소스라 하자.
   - (i) $U = \mathcal{R}_i^-V$이면 $U_i^{\mathrm{in}} = V_i^{\mathrm{out}}$이고 $\xi_{U,i} : V_i^{\mathrm{out}} \to V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}$는 $y$를 $y + \operatorname{Ran} \zeta_{V,i}$로 보낸다. 따라서 $\xi_{U,i}$는 전사이고 $(\mathcal{R}_i^+\mathcal{R}_i^-V)_i = \operatorname{Ran} \zeta_{V,i}$이다.
   - (ii) $j \ne i$에서 항등함수이고 $i$에서 $v$를 $\zeta_{V,i}(v)$로 보내는 묶음을 $\lambda_V$라 하면, $\lambda_V : V \to \mathcal{R}_i^+\mathcal{R}_i^-V$는 전사인 사상이다. 그 핵은 $i$에서 $\operatorname{Ker} \zeta_{V,i}$, $j \ne i$에서 $\{0\}$이다. $\lambda_V$가 동형사상인 것은 정확히 $\zeta_{V,i}$가 단사일 때이다. $f : V \to W$가 사상이면 $\lambda_W \circ f = \mathcal{R}_i^+\mathcal{R}_i^-f \circ \lambda_V$이다.
3. (나누기) $V$가 유한차원 표현이라 하자.
   - (i) $i$가 싱크이고 $m = \dim_F(V_i/\operatorname{Ran} \xi_{V,i})$이면 $V \cong \mathcal{R}_i^-\mathcal{R}_i^+V \oplus \mathsf{S}_i^m$이다.
   - (ii) $i$가 소스이고 $m = \dim_F \operatorname{Ker} \zeta_{V,i}$이면 $V \cong \mathcal{R}_i^+\mathcal{R}_i^-V \oplus \mathsf{S}_i^m$이다.
4. (싱크에서의 판정) $i$가 $Q$의 싱크이고 $V$가 유한차원 표현이면 다음은 서로 같다.
   - (가) $\xi_{V,i}$는 전사이다.
   - (나) $V \cong \mathsf{S}_i \oplus X$인 $Q$의 표현 $X$가 없다.
   - (다) $\kappa_V$는 동형사상이다.
   - (라) $\mathcal{R}_i^-\mathcal{R}_i^+V \cong V$이다.
   - (마) $\underline{\dim}\,\mathcal{R}_i^+V = s_i(\underline{\dim}\,V)$이다.
5. (소스에서의 판정) $i$가 $Q$의 소스이고 $V$가 유한차원 표현이면 다음은 서로 같다.
   - (가) $\zeta_{V,i}$는 단사이다.
   - (나) $V \cong \mathsf{S}_i \oplus X$인 $Q$의 표현 $X$가 없다.
   - (다) $\lambda_V$는 동형사상이다.
   - (라) $\mathcal{R}_i^+\mathcal{R}_i^-V \cong V$이다.
   - (마) $\underline{\dim}\,\mathcal{R}_i^-V = s_i(\underline{\dim}\,V)$이다.
6. (반사 함자의 값이 되는 표현) $U$가 $\sigma_iQ$의 표현이라 하자. $i$가 $Q$의 싱크이면, $U \cong \mathcal{R}_i^+V$인 $Q$의 표현 $V$가 있는 것은 정확히 $\zeta_{U,i}$가 단사일 때이다. $i$가 $Q$의 소스이면, $U \cong \mathcal{R}_i^-V$인 $Q$의 표현 $V$가 있는 것은 정확히 $\xi_{U,i}$가 전사일 때이다.
:::

:::english
$F$ is a field, $Q$ is a quiver and $i$ is a vertex of $Q$. Representations, morphisms, dimension vectors and $\mathsf{S}_i$ are those of the item on representations of a quiver; subrepresentations, images and kernels are those of the item on subrepresentations and quotient representations; and the direct sums $V \oplus W$ and $V^m$ are those of the item on direct sums of quiver representations. Sinks, sources, $\sigma_iQ$ and $s_i$ are those of the item on reflections on dimension vectors. $V_i^{\mathrm{in}}$, $V_i^{\mathrm{out}}$, $\xi_{V,i}$, $\zeta_{V,i}$, $\iota_a$ and the reflection functors $\mathcal{R}_i^+$, $\mathcal{R}_i^-$ are those of the item on reflection functors. $V$ and $W$ are representations of $Q$.

If $i$ is a sink of $Q$, it is a source of $\sigma_iQ$ and $\sigma_i(\sigma_iQ) = Q$, so $\mathcal{R}_i^-\mathcal{R}_i^+V$ is a representation of $Q$. If $i$ is a source of $Q$, it is a sink of $\sigma_iQ$ and $\mathcal{R}_i^+\mathcal{R}_i^-V$ is a representation of $Q$. The following hold.

1. (Sink) Let $i$ be a sink of $Q$.
   - (i) If $U = \mathcal{R}_i^+V$, then $U_i^{\mathrm{out}} = V_i^{\mathrm{in}}$ and $\zeta_{U,i} : \operatorname{Ker} \xi_{V,i} \to V_i^{\mathrm{in}}$ is the inclusion. Hence $\zeta_{U,i}$ is injective and $(\mathcal{R}_i^-\mathcal{R}_i^+V)_i = V_i^{\mathrm{in}}/\operatorname{Ker} \xi_{V,i}$.
   - (ii) Let $\kappa_V$ be the family that is the identity at $j \ne i$ and sends $x + \operatorname{Ker} \xi_{V,i}$ to $\xi_{V,i}(x)$ at $i$. Then $\kappa_V : \mathcal{R}_i^-\mathcal{R}_i^+V \to V$ is an injective morphism. Its image is $\operatorname{Ran} \xi_{V,i}$ at $i$ and $V_j$ at $j \ne i$. $\kappa_V$ is an isomorphism exactly when $\xi_{V,i}$ is surjective. If $f : V \to W$ is a morphism, then $f \circ \kappa_V = \kappa_W \circ \mathcal{R}_i^-\mathcal{R}_i^+f$.
2. (Source) Let $i$ be a source of $Q$.
   - (i) If $U = \mathcal{R}_i^-V$, then $U_i^{\mathrm{in}} = V_i^{\mathrm{out}}$ and $\xi_{U,i} : V_i^{\mathrm{out}} \to V_i^{\mathrm{out}}/\operatorname{Ran} \zeta_{V,i}$ sends $y$ to $y + \operatorname{Ran} \zeta_{V,i}$. Hence $\xi_{U,i}$ is surjective and $(\mathcal{R}_i^+\mathcal{R}_i^-V)_i = \operatorname{Ran} \zeta_{V,i}$.
   - (ii) Let $\lambda_V$ be the family that is the identity at $j \ne i$ and sends $v$ to $\zeta_{V,i}(v)$ at $i$. Then $\lambda_V : V \to \mathcal{R}_i^+\mathcal{R}_i^-V$ is a surjective morphism. Its kernel is $\operatorname{Ker} \zeta_{V,i}$ at $i$ and $\{0\}$ at $j \ne i$. $\lambda_V$ is an isomorphism exactly when $\zeta_{V,i}$ is injective. If $f : V \to W$ is a morphism, then $\lambda_W \circ f = \mathcal{R}_i^+\mathcal{R}_i^-f \circ \lambda_V$.
3. (Splitting) Let $V$ be a finite-dimensional representation.
   - (i) If $i$ is a sink and $m = \dim_F(V_i/\operatorname{Ran} \xi_{V,i})$, then $V \cong \mathcal{R}_i^-\mathcal{R}_i^+V \oplus \mathsf{S}_i^m$.
   - (ii) If $i$ is a source and $m = \dim_F \operatorname{Ker} \zeta_{V,i}$, then $V \cong \mathcal{R}_i^+\mathcal{R}_i^-V \oplus \mathsf{S}_i^m$.
4. (Criterion at a sink) If $i$ is a sink of $Q$ and $V$ is finite-dimensional, the following are equivalent.
   - (a) $\xi_{V,i}$ is surjective.
   - (b) There is no representation $X$ of $Q$ with $V \cong \mathsf{S}_i \oplus X$.
   - (c) $\kappa_V$ is an isomorphism.
   - (d) $\mathcal{R}_i^-\mathcal{R}_i^+V \cong V$.
   - (e) $\underline{\dim}\,\mathcal{R}_i^+V = s_i(\underline{\dim}\,V)$.
5. (Criterion at a source) If $i$ is a source of $Q$ and $V$ is finite-dimensional, the following are equivalent.
   - (a) $\zeta_{V,i}$ is injective.
   - (b) There is no representation $X$ of $Q$ with $V \cong \mathsf{S}_i \oplus X$.
   - (c) $\lambda_V$ is an isomorphism.
   - (d) $\mathcal{R}_i^+\mathcal{R}_i^-V \cong V$.
   - (e) $\underline{\dim}\,\mathcal{R}_i^-V = s_i(\underline{\dim}\,V)$.
6. (Which representations are values) Let $U$ be a representation of $\sigma_iQ$. If $i$ is a sink of $Q$, there is a representation $V$ of $Q$ with $U \cong \mathcal{R}_i^+V$ exactly when $\zeta_{U,i}$ is injective. If $i$ is a source of $Q$, there is a representation $V$ of $Q$ with $U \cong \mathcal{R}_i^-V$ exactly when $\xi_{U,i}$ is surjective.
:::

## 직관

싱크 $i$에서 반사하면 들어오는 벡터들 사이의 관계식만 남고 $V_i$는 사라집니다. 되돌려 반사하면 들어오는 공간을 모두 모은 것을 관계식으로 나눕니다. 동형 정리에 의해 그 몫은 들어오는 벡터들이 $V_i$ 안에서 실제로 닿는 부분, 곧 $\operatorname{Ran} \xi_{V,i}$와 같습니다. 그래서 되살릴 수 있는 것은 닿는 부분까지입니다.

닿지 않는 부분은 어떻게 생겼을까요? $\operatorname{Ran} \xi_{V,i}$의 짝이 되는 부분공간을 $V_i$ 안에 하나 잡으면, 거기로는 아무 화살표도 들어오지 않고 싱크이므로 나가는 화살표도 없습니다. 다른 꼭짓점과 이어지지 않은 채 $i$에 홀로 놓인 공간이고, 이것이 $\mathsf{S}_i$를 차원만큼 더한 것입니다. 그림을 복사기에 두 번 넣었을 때 다른 선과 이어지지 않은 점만 지워지는 셈입니다.

(4)와 (5)의 (마)는 실제로 쓰는 판정입니다. 차원만 세어 보면 잃어버린 것이 있는지를 알 수 있습니다. 표현을 직합으로 나누어 보지 않아도 됩니다.

## 증명

:::idea
(1)과 (2)는 정의를 두 번 이어 쓴 것이다. (3)은 $\operatorname{Ran} \xi_{V,i}$나 $\operatorname{Ker} \zeta_{V,i}$의 짝이 되는 부분공간을 $V_i$ 안에 잡으면, 꼭짓점 $i$가 싱크나 소스라는 것 때문에 두 조각이 모두 부분표현이 된다는 것이다.
:::

:::hint
$\sigma_iQ$에서 $i$의 나가는 화살표는 $Q$에서 $i$로 들어오던 화살표이다. $\mathcal{R}_i^+V$가 그 화살표에 놓는 사상을 모두 모으면 어떤 함수인가?
:::

:::hint
(4)에서 (나)가 성립하지 않으면 $V$에서 $\mathsf{S}_i$로 가는 전사인 사상이 있다. 그 $i$-성분을 $\xi_{V,i}$와 합성해 보아라.
:::

:::proof
**(1)의 증명.** (i) $\sigma_iQ$에서 $i$에서 나가는 화살표는 $\mathsf{t}(a) = i$인 $Q$의 화살표 $a$이고 $\sigma_iQ$에서의 끝점은 $\mathsf{s}(a) \ne i$이다. $U_{\mathsf{s}(a)} = V_{\mathsf{s}(a)}$이므로 $U_i^{\mathrm{out}} = V_i^{\mathrm{in}}$이다. $x \in \operatorname{Ker} \xi_{V,i}$이면 $U_a x = x_a$이므로 $\zeta_{U,i}(x) = (x_a) = x$이다. 나머지는 $\mathcal{R}_i^-$의 정의이다.

(ii) [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (ii)에 의해 $\kappa_V$의 $i$-성분은 상이 $\operatorname{Ran} \xi_{V,i}$인 단사 선형사상이다. $\mathsf{t}(a) \ne i$인 화살표에서는 양 끝이 $i$가 아니고 두 표현의 사상이 모두 $V_a$이다. $\mathsf{t}(a) = i$이면 $\mathcal{R}_i^-\mathcal{R}_i^+V$의 사상은 $y \in V_{\mathsf{s}(a)}$를 $\iota_a(y) + \operatorname{Ker} \xi_{V,i}$로 보내고, $\kappa_V$로 다시 보내면 $\xi_{V,i}(\iota_a(y)) = V_a y$이다. 따라서 $\kappa_V$는 단사인 사상이고 상은 적은 것과 같다. 퀴버의 부분표현과 몫표현의 (2)의 (i)에 의해 $\kappa_V$가 동형사상인 것은 정확히 전사일 때, 곧 $\operatorname{Ran} \xi_{V,i} = V_i$일 때이다. $f$에 관한 등식은 $j \ne i$에서 두 쪽이 모두 $f_j$이고, $i$에서는 $x + \operatorname{Ker} \xi_{V,i}$를 보낸 값이 $f_i(\xi_{V,i}(x))$와 $\xi_{W,i}(f_i^{\mathrm{in}}(x))$이므로 [[reflection-functor|반사 함자]]의 (1)의 (i)이다.

**(2)의 증명.** (i) $\sigma_iQ$에서 $i$로 들어오는 화살표는 $\mathsf{s}(a) = i$인 $Q$의 화살표 $a$이고 $\sigma_iQ$에서의 시작점은 $\mathsf{t}(a) \ne i$이다. $U_{\mathsf{t}(a)} = V_{\mathsf{t}(a)}$이므로 $U_i^{\mathrm{in}} = V_i^{\mathrm{out}}$이다. $y \in V_i^{\mathrm{out}}$이면 $\xi_{U,i}(y)$는 $\iota_a(y_a) + \operatorname{Ran} \zeta_{V,i}$들의 합이고 $y$는 $\iota_a(y_a)$들의 합이므로 $\xi_{U,i}(y) = y + \operatorname{Ran} \zeta_{V,i}$이다. 그 핵은 $\operatorname{Ran} \zeta_{V,i}$이다.

(ii) $\lambda_V$의 $i$-성분은 $V_i$에서 $\operatorname{Ran} \zeta_{V,i}$로 가는 전사 선형사상이고 핵은 $\operatorname{Ker} \zeta_{V,i}$이다. $\mathsf{s}(a) \ne i$인 화살표에서는 두 표현의 사상이 모두 $V_a$이다. $\mathsf{s}(a) = i$이면 $\mathcal{R}_i^+\mathcal{R}_i^-V$의 사상은 모임의 $a$-성분을 읽는 것이므로 $\zeta_{V,i}(v)$를 $V_a v$로 보낸다. 따라서 $\lambda_V$는 전사인 사상이고, 동형사상인 것은 정확히 $\operatorname{Ker} \zeta_{V,i} = \{0\}$일 때이다. $f$에 관한 등식은 $i$에서 $\zeta_{W,i}(f_i(v)) = f_i^{\mathrm{out}}(\zeta_{V,i}(v))$이고, 반사 함자의 (1)의 (i)이다.

**(3)의 증명.** 먼저 $N$이 $V_i$의 $m$차원 부분공간이고 $i$에서 $N$, 다른 꼭짓점에서 $\{0\}$인 묶음 $K$가 $V$의 부분표현이며 $K$의 모든 화살표의 사상이 영사상이면 $K \cong \mathsf{S}_i^m$이다. 이것은 $N$의 기저의 벡터마다 그것이 생성하는 부분공간을 $i$에 놓은 부분표현이 $\mathsf{S}_i$와 동형이고([[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (6)의 (i)), $K$가 이 $m$개의 내부 직합이라는 것([[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (2)의 (i), (1)의 (iii))에서 나온다. 이것을 (A)라 하자.

(i) $\operatorname{Ran} \xi_{V,i}$의 기저를 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)로 $V_i$의 기저로 늘리고, 늘린 벡터들이 생성하는 부분공간을 $C$라 하자. $V_i$는 $\operatorname{Ran} \xi_{V,i}$와 $C$의 내부 직합이고 $\dim_F C = m$이다. $i$에서 $C$이고 다른 곳에서 $\{0\}$인 묶음 $K$는, $i$에서 나가는 화살표가 없으므로 부분표현이고 모든 화살표에서 영사상이다. $i$에서 $\operatorname{Ran} \xi_{V,i}$이고 $j \ne i$에서 $V_j$인 묶음은 (1)의 (ii)에 의해 $\operatorname{Ran} \kappa_V$이다. 꼭짓점마다 $V_j$는 두 부분표현의 공간의 내부 직합이므로 $V$는 $\operatorname{Ran} \kappa_V$와 $K$의 내부 직합이고, $\kappa_V$가 단사이므로 $\operatorname{Ran} \kappa_V \cong \mathcal{R}_i^-\mathcal{R}_i^+V$이다. (A)를 쓴다.

(ii) $\operatorname{Ker} \zeta_{V,i}$의 기저를 $V_i$의 기저로 늘리고, 늘린 벡터들이 생성하는 부분공간을 $C$라 하자. $i$에서 $\operatorname{Ker} \zeta_{V,i}$이고 다른 곳에서 $\{0\}$인 묶음 $K$는 $\lambda_V$의 핵이므로 부분표현이고, $\mathsf{s}(a) = i$인 $a$에서 $V_a$가 $\operatorname{Ker} \zeta_{V,i}$를 $0$으로 보내므로 모든 화살표에서 영사상이다. $i$에서 $C$이고 $j \ne i$에서 $V_j$인 묶음 $Y$는, $i$로 들어오는 화살표가 없으므로 부분표현이다. $V$는 $Y$와 $K$의 내부 직합이다. $\lambda_V$를 $Y$로 제한한 사상은 핵이 $Y \cap K = 0$이므로 단사이고, $V = Y + K$이며 $\lambda_V$가 전사이므로 전사이다. 따라서 $Y \cong \mathcal{R}_i^+\mathcal{R}_i^-V$이고 (A)를 쓴다.

**(4)의 증명.** $m = \dim_F(V_i/\operatorname{Ran} \xi_{V,i})$라 하자. (가)는 $m = 0$이라는 것이다. (가)와 (다)가 같다는 것은 (1)의 (ii)이고, (가)와 (마)가 같다는 것은 반사 함자의 (3)이다. (다)이면 (라)이다. (라)이면 $i$에서 차원을 견주어 $\dim_F V_i = \dim_F(V_i^{\mathrm{in}}/\operatorname{Ker} \xi_{V,i}) = \dim_F \operatorname{Ran} \xi_{V,i}$이므로 (가)이다.

(가)가 아니면 $m \ge 1$이고, (3)의 (i)과 퀴버의 표현의 직합의 (1)의 (iii)에 의해 $V \cong \mathsf{S}_i \oplus (\mathsf{S}_i^{m-1} \oplus \mathcal{R}_i^-\mathcal{R}_i^+V)$이므로 (나)가 아니다. (나)가 아니면 $V \cong \mathsf{S}_i \oplus X$인 $X$가 있고, 이 동형사상과 첫째 사영의 합성은 전사인 사상 $\beta : V \to \mathsf{S}_i$이다. $\mathsf{S}_i$의 화살표의 사상은 모두 영사상이므로 $\mathsf{t}(a) = i$인 모든 $a$에서 $\beta_i \circ V_a = 0$이고, 따라서 $\beta_i \circ \xi_{V,i} = 0$이다. $\beta_i \ne 0$이므로 $\operatorname{Ran} \xi_{V,i} \ne V_i$, 곧 (가)가 아니다.

**(5)의 증명.** $m = \dim_F \operatorname{Ker} \zeta_{V,i}$라 하자. (가)는 $m = 0$이라는 것이다. (가)와 (다)가 같다는 것은 (2)의 (ii)이고, (가)와 (마)가 같다는 것은 반사 함자의 (3)이다. (다)이면 (라)이다. (라)이면 $\dim_F V_i = \dim_F \operatorname{Ran} \zeta_{V,i}$이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (ii)에 의해 (가)이다.

(가)가 아니면 $m \ge 1$이고 (3)의 (ii)에 의해 $V \cong \mathsf{S}_i \oplus (\mathsf{S}_i^{m-1} \oplus \mathcal{R}_i^+\mathcal{R}_i^-V)$이므로 (나)가 아니다. (나)가 아니면 $V \cong \mathsf{S}_i \oplus X$이고, 첫째 포함 사상과 이 동형사상의 역의 합성은 단사인 사상 $\alpha : \mathsf{S}_i \to V$이다. $v = \alpha_i(1)$은 $0$이 아니고, $\mathsf{s}(a) = i$인 모든 $a$에서 $V_a v = 0$이므로 $\zeta_{V,i}(v) = 0$이다. 곧 (가)가 아니다.

**(6)의 증명.** $h : U \to U'$이 $\sigma_iQ$의 표현의 동형사상이면 반사 함자의 (1)의 (i)에 의해 $\zeta_{U',i} \circ h_i = h_i^{\mathrm{out}} \circ \zeta_{U,i}$, $\xi_{U',i} \circ h_i^{\mathrm{in}} = h_i \circ \xi_{U,i}$이고 $h_i$, $h_i^{\mathrm{in}}$, $h_i^{\mathrm{out}}$은 전단사이다. 그러므로 $\zeta$가 단사인 것과 $\xi$가 전사인 것은 동형인 표현에서 같다. $i$가 $Q$의 싱크라 하자. $U \cong \mathcal{R}_i^+V$이면 (1)의 (i)에 의해 $\zeta_{U,i}$는 단사이다. 거꾸로 $\zeta_{U,i}$가 단사이면, $i$는 $\sigma_iQ$의 소스이므로 (2)의 (ii)를 $\sigma_iQ$와 $U$에 써서 $U \cong \mathcal{R}_i^+(\mathcal{R}_i^-U)$이다. $i$가 $Q$의 소스이면 앞의 문장은 (2)의 (i)에서 나오고, 뒤의 문장은 $i$가 $\sigma_iQ$의 싱크이므로 (1)의 (ii)를 $\sigma_iQ$와 $U$에 써서 $U \cong \mathcal{R}_i^-(\mathcal{R}_i^+U)$이다.
:::

## 예시와 반례

:::example[닿지 않는 방향을 떼어 내기]
$1 \to 2$에서 $V_1 = F$, $V_2 = F^2$, $V_a(c) = (c, c)$라 합시다. $2$는 싱크이고 $\operatorname{Ran} \xi_{V,2} = F(1, 1)$이므로 $m = 1$입니다. $\operatorname{Ker} \xi_{V,2} = \{0\}$이므로 $\mathcal{R}_2^+V$는 $\sigma_2Q$의 $\mathsf{S}_1$과 동형이고, $\mathcal{R}_2^-\mathcal{R}_2^+V$는 $F \to F$에 항등함수를 놓은 표현과 동형입니다. $C = F(0, 1)$로 잡으면 $V \cong (F \to F) \oplus \mathsf{S}_2$이고, $C = F(1, 0)$으로 잡아도 됩니다. 나누는 방법은 하나가 아니지만 조각의 동형은 달라지지 않습니다.
:::

:::example[차원만 세어 판정하기]
$3$-부분공간 퀴버 $1, 2, 3 \to 4$의 표현 $V$의 차원벡터가 $(1, 1, 1, 2)$라 합시다. $s_4(1, 1, 1, 2) = (1, 1, 1, 1)$입니다. $\operatorname{Ker} \xi_{V,4}$의 차원이 $1$이면 (4)에 의해 $V$에는 $\mathsf{S}_4$와 동형인 직합인자가 없고, 세 상의 합은 $V_4$ 전체입니다. 핵의 차원이 $2$이면 세 상이 한 직선 안에 있고 $\mathsf{S}_4$가 하나 떨어져 나옵니다. 핵의 차원이 $3$이면 세 사상이 모두 영사상이고 $\mathsf{S}_4$가 둘 떨어져 나옵니다.
:::

:::counterexample[다른 표현이 같은 표현으로 가는 경우]
$i$가 싱크이면 모든 $m \ge 0$에서 $\mathcal{R}_i^+(V \oplus \mathsf{S}_i^m) \cong \mathcal{R}_i^+V \oplus 0 \cong \mathcal{R}_i^+V$입니다. $V$가 유한차원이면 $V \oplus \mathsf{S}_i^m$들은 차원벡터가 달라 둘씩 동형이 아닌데 반사한 결과는 모두 동형입니다. 결과만 보고 처음 표현을 알 수 있는 것은 $\mathsf{S}_i$가 직합인자로 들어 있지 않다는 것을 알 때입니다.
:::

## 확인 질문

:::check[싱크에서 반사하고, 되돌리고, 다시 반사하면 처음 반사한 것과 같을까요?]
언제나 동형입니다. $U = \mathcal{R}_i^+V$는 (1)의 (i)에 의해 $\zeta_{U,i}$가 단사이고, (2)의 (ii)를 $\sigma_iQ$의 표현 $U$에 쓰면 $U \cong \mathcal{R}_i^+\mathcal{R}_i^-U$입니다. 한 번 반사할 때 잃을 것을 이미 다 잃었기 때문에 그 뒤에는 잃을 것이 없습니다.
:::

:::check[싱크 i 에서 dim V 를 반사한 벡터에 음수가 있으면 무엇을 알 수 있을까요?]
$V$가 유한차원이면 $\mathsf{S}_i$와 동형인 직합인자가 있습니다. 없다면 (4)에 의해 $s_i(\underline{\dim}\,V)$가 표현 $\mathcal{R}_i^+V$의 차원벡터이므로 음수가 나올 수 없습니다. 음수의 절댓값을 $r$라 하면 $\mathsf{S}_i$가 적어도 $r$개 떨어져 나옵니다. [[reflection-functor|반사 함자]]의 (3)에서 $\dim_F(V_i/\operatorname{Ran} \xi_{V,i})$를 더한 값이 $0$ 이상이어야 하기 때문입니다.
:::
