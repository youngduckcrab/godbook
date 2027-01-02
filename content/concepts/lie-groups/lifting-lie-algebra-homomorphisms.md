---
title: 리 대수 준동형을 리 군으로 올리기
title_en: "Lifting Lie Algebra Homomorphisms to Lie Groups"
aliases: ["리 대수 준동형의 올림", "리 군의 피복 준동형", "단일연결 리 군의 분류", "Lie's second theorem", "covering homomorphism of Lie groups", "integration of Lie algebra homomorphisms"]
kind: theorem
field: lie-groups
msc: ["22E15", "22E60", "57T10"]
level: grad
summary: "연결인 리 군으로 가는 준동형이 피복 사상인 것과 그 미분이 동형사상인 것이 같음을 보인다. 이를 그래프의 부분군에 써서, 단일연결인 리 군에서는 모든 리 대수 준동형이 리 군 준동형 하나에서 나온다는 것을 증명한다."
requires: [lie-subgroup-correspondence, closed-subgroups-of-lie-groups, exponential-map-of-a-lie-group, lie-group, constant-rank-theorem, submanifold-of-an-abstract-manifold, differential-and-curves, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, lie-algebra, covering-map, covering-from-a-group-action, lifting-criterion, uniqueness-of-lifts, simply-connected-space, locally-path-connected-space, group-action, orbit-of-an-action, subgroup-examples, continuous-image-of-compact, derivative-of-a-continuous-homomorphism, su2-to-so3, su2-and-so3-lie-algebras, su2-covers-so3, unit-circle-parametrization]
proof: full
sources:
  - ref: alexandrino-bettiol-lie-groups
    loc: "Definition 1.24–Corollary 1.29, p. 11–13; Exercise 3.26, 3.27, p. 51"
    checked: original
    note: "피복인 것과 미분이 동형사상인 것이 같다는 것은 Proposition 1.26 (p. 11–12), 준동형의 올림은 Theorem 1.28 (p. 12–13), 단일연결인 리 군의 비교는 Corollary 1.29 (p. 13)이다. 그래프의 리 대수로 만든 부분군을 쓰는 증명을 따른다. 준동형의 유일성을 출처는 Lemma 1.27 (p. 12)에서 그래프의 부분군으로, 이 항목은 지수사상으로 얻는다. (1)의 (ii)는 보편 피복의 경우에 Exercise 3.26 의 (i)이고, 예시 'SU(2) 에서 나가는 준동형'의 SO(3) 으로 가는 피복은 Exercise 3.27 에 있다."
  - ref: chua-differential-geometry
    loc: "Lie groups, dg.tex:1593–1595"
    checked: original
    note: "준동형의 올림의 진술만 있고 증명은 없다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
리 군 준동형과 그 미분은 [[lie-group|리 군과 그 리 대수]]의 것이고, 피복 사상은 [[covering-map|피복 사상]], 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이다. $G$, $H$는 리 군이고 $\mathfrak{g}$, $\mathfrak{h}$는 그 리 대수이다.

다음이 성립한다.

1. (피복인 준동형) $\pi : G \to H$가 리 군 준동형이고 $H$가 연결이라 하자.
   - (i) $\pi$가 피복 사상인 것은 정확히 $d_e\pi : \mathfrak{g} \to \mathfrak{h}$가 동형사상일 때이다.
   - (ii) 이때 $\operatorname{Ker} \pi$는 이산인 닫힌 정규부분군이고, $G$가 연결이면 $G$의 중심에 포함된다.
2. (준동형의 올림) $G$가 단일연결이고 $\theta : \mathfrak{g} \to \mathfrak{h}$가 리 대수 준동형이면, $d_e\varphi = \theta$인 리 군 준동형 $\varphi : G \to H$가 꼭 하나 있다. 여기에 더해 $H$가 연결이고 $\theta$가 동형사상이면 $\varphi$는 피복 사상이다.
3. (국소 준동형) $G$가 단일연결이 아니어도, $\theta : \mathfrak{g} \to \mathfrak{h}$가 리 대수 준동형이면 $G$에서 $e$의 열린 근방 $V$와 매끄러운 $\varphi : V \to H$가 있어 $d_e\varphi = \theta$이고, $a, b, ab \in V$이면 $\varphi(ab) = \varphi(a)\varphi(b)$이다.
4. (단일연결인 리 군의 비교) $G$와 $H$가 단일연결이면, $G$와 $H$가 리 군으로서 동형인 것은 정확히 $\mathfrak{g}$와 $\mathfrak{h}$가 리 대수로서 동형일 때이다.
:::

:::english
Let $G$ and $H$ be Lie groups with Lie algebras $\mathfrak{g}$ and $\mathfrak{h}$.

1. (Covering homomorphisms) Let $\pi : G \to H$ be a Lie group homomorphism with $H$ connected. Then $\pi$ is a covering map exactly when $d_e\pi$ is an isomorphism. In that case the kernel is a closed discrete normal subgroup, and it is central if $G$ is connected.
2. (Lifting homomorphisms) If $G$ is simply connected, every Lie algebra homomorphism $\theta : \mathfrak{g} \to \mathfrak{h}$ is $d_e\varphi$ for exactly one Lie group homomorphism $\varphi : G \to H$. If moreover $H$ is connected and $\theta$ is an isomorphism, $\varphi$ is a covering map.
3. (Local homomorphisms) For arbitrary $G$ there are an open neighbourhood $V$ of $e$ and a smooth $\varphi : V \to H$ with $d_e\varphi = \theta$ and $\varphi(ab) = \varphi(a)\varphi(b)$ whenever $a, b, ab \in V$.
4. (Simply connected groups) Two simply connected Lie groups are isomorphic exactly when their Lie algebras are isomorphic.
:::

## 직관

준동형 $\varphi$를 찾는 대신 그 그래프를 찾습니다. 그래프는 $G \times H$의 부분군이고, 그 리 대수는 $\theta$의 그래프여야 합니다. $\theta$의 그래프는 부분 리 대수이므로 대응하는 연결인 리 부분군 $K$는 늘 있습니다. 남은 질문은 $K$가 정말 함수의 그래프인지, 곧 $K$에서 첫째 성분으로 가는 사상이 전단사인지입니다.

이 사상은 피복 사상입니다. $G$ 위를 한 바퀴 돌아 제자리로 왔을 때 $K$에서는 다른 층으로 올라가 있을 수 있습니다. $G$가 단일연결이면 그럴 수 없고, $K$는 그래프입니다. 원 $\mathbb{T}$에서 $\mathbb{R}$로 가는 준동형이 자명한 것밖에 없는 까닭도 여기에 있습니다. $\theta \ne 0$이면 한 바퀴 돌 때마다 $K$가 다른 층으로 올라갑니다.

## 증명

:::idea
$\{(v, \theta(v))\}$에 대응하는 $G \times H$의 연결인 리 부분군 $K$를 잡고, $K \to G$가 피복임을 보인 뒤 $G$의 항등사상을 들어 올린다.
:::

:::hint
$\pi$가 $e$의 근방 $U$에서 단사이고 $\gamma$가 $e$가 아닌 핵의 원소이면, $\gamma U$와 $U$는 만날 수 있는가?
:::

:::proof
**(1).** $d_e\pi$가 동형사상이라 하자. 계수가 일정하므로 $\pi$는 국소 미분동형이고 열린 사상이다. $\pi(G)$는 $H$의 열린 부분군이고 $H$가 연결이므로 $\pi$는 전사이다(리 군과 그 리 대수의 (5)의 (ii)). $\Gamma = \operatorname{Ker} \pi$는 왼쪽 곱으로 $G$에 작용한다. $e$의 열린 근방 $U$에서 $\pi$가 단사라 하자. $g \in G$이면 $Ug$는 $g$의 열린 근방이고, $\gamma \in \Gamma$에 대하여 $\gamma ug = u'g$인 $u, u' \in U$가 있으면 $\pi(u) = \pi(u')$이므로 $u = u'$이고 $\gamma = e$이다. 곧 이 작용은 판을 가르는 작용이다. $\pi(g) = \pi(g')$인 것은 $g'g^{-1} \in \Gamma$, 곧 $g' \in \Gamma g$인 것과 같으므로, [[covering-from-a-group-action|군의 작용으로 얻는 피복]]의 (6)에 의해 $\pi$는 피복 사상이다.

거꾸로 $\pi$가 피복 사상이면 $e$의 열린 근방 $V$와 $H$의 열린집합 $U$가 있어 $\pi|_V : V \to U$는 위상동형사상이다. 이것은 계수가 일정한 매끄러운 전단사이므로 리 군과 그 리 대수의 (3)에 의해 미분동형이고 $d_e\pi$는 동형사상이다.

(ii) $\pi$의 계수는 $\dim G$이므로 리 군과 그 리 대수의 (4)의 (iii)에 의해 $\operatorname{Ker} \pi$는 닫힌 $0$차원 부분다양체, 곧 이산인 닫힌 정규부분군이다. $G$가 연결이고 $\gamma \in \operatorname{Ker} \pi$이면, $g$를 $g\gamma g^{-1}$로 보내는 $G \to \operatorname{Ker} \pi$는 연결공간에서 이산공간으로 가는 연속함수이므로 상수이고 그 값은 $g = e$에서의 값 $\gamma$이다.

**(그래프의 부분군).** $\theta : \mathfrak{g} \to \mathfrak{h}$가 리 대수 준동형이라 하자. $G \times H$의 리 대수를 $\mathfrak{g} \times \mathfrak{h}$로 보면(리 군과 그 리 대수의 (6)) $\{(v, \theta(v)) : v \in \mathfrak{g}\}$는 부분 리 대수이다. 이것을 리 대수로 갖는 $G \times H$의 연결인 리 부분군을 $K$라 하자([[lie-subgroup-correspondence|리 부분군과 부분 리 대수의 대응]]의 (3)). 두 성분이 주는 리 군 준동형을 $p : K \to G$, $r : K \to H$라 하면 $d_ep(v, \theta(v)) = v$이고 $d_er(v, \theta(v)) = \theta(v)$이다. $d_ep$는 동형사상이다.

**(2).** $G$는 단일연결이므로 연결이고, (1)에 의해 $p$는 피복 사상이다. $G$는 [[abstract-smooth-manifold|국소 경로연결]]이므로 [[lifting-criterion|들어올림 판정법]]의 (4)에 의해 $p \circ s$가 $G$의 항등사상이고 $s(e) = e$인 연속함수 $s : G \to K$가 있다. $s \circ p : K \to K$와 $K$의 항등사상은 둘 다 $p$의 들어올림이고 $e$에서 값이 같으며 $K$는 연결이므로, [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 $s \circ p$는 항등사상이다. 따라서 $p$는 전단사인 리 군 준동형이고, 리 군과 그 리 대수의 (4)의 (i)에 의해 동형사상이다. $\varphi = r \circ p^{-1}$로 두면 $d_e\varphi(v) = \theta(v)$이다. 유일성은 [[exponential-map-of-a-lie-group|리 군의 지수사상]]의 (3)의 (ii)이고, 마지막 문장은 (1)의 (i)이다.

**(3).** 역함수 정리에 의해 $K$에서 $e$의 열린 근방 $W$가 있어 $p|_W$는 열린집합 위로 가는 미분동형이다. 곱이 연속이므로 $e$의 열린 근방 $W' \subseteq W$가 있어 $a', b' \in W'$이면 $a'b' \in W$이다. $V = p(W')$, $\sigma = (p|_{W'})^{-1} : V \to W'$, $\varphi = r \circ \sigma$로 둔다. $a, b, ab \in V$이면 $\sigma(a)\sigma(b)$와 $\sigma(ab)$는 둘 다 $W$의 원소이고 $p$의 값이 $ab$로 같으므로 서로 같다. $r$은 준동형이므로 $\varphi(a)\varphi(b) = \varphi(ab)$이다. $d_e\varphi = \theta$인 것은 (2)에서와 같다.

**(4).** $G$와 $H$가 동형이면 그 동형사상의 미분이 리 대수의 동형사상이다. 거꾸로 $\theta : \mathfrak{g} \to \mathfrak{h}$가 동형사상이면 (2)에 의해 $d_e\varphi = \theta$, $d_e\psi = \theta^{-1}$인 리 군 준동형 $\varphi : G \to H$, $\psi : H \to G$가 있다. $\psi \circ \varphi$와 $\varphi \circ \psi$는 $e$에서의 미분이 항등사상이므로 (2)의 유일성에 의해 항등사상이다.
:::

## 예시와 반례

:::example[SU(2) 에서 나가는 준동형]
$\operatorname{SU}(2)$는 단일연결입니다([[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)). [[closed-subgroups-of-lie-groups|리 군의 닫힌 부분군과 몫]]의 (4)에 의해 이것은 리 대수가 $\mathfrak{su}(2)$인 리 군입니다. 그래서 리 대수 준동형 $\mathfrak{su}(2) \to \mathfrak{gl}_N(\mathbb{C})$는 모두 리 군 준동형 $\operatorname{SU}(2) \to GL_N(\mathbb{C})$ 하나에서 나옵니다. $\mathfrak{su}(2)$와 $\mathfrak{so}(3)$의 동형사상이 주는 준동형은 앞 강의의 두 겹 준동형 $\Phi_{\mathrm{rot}}$이고, (1)에 의해 피복 사상입니다.
:::

:::example[벡터공간에서 나가는 준동형]
$\mathbb{R}^n$은 단일연결이므로 $[\theta(v), \theta(w)] = 0$인 선형사상 $\theta : \mathbb{R}^n \to \mathfrak{h}$마다 준동형 $\varphi : \mathbb{R}^n \to H$가 하나 있습니다. 식으로는 $\varphi(v) = \exp(\theta(v))$입니다. $n = 1$이면 한 매개변수 부분군입니다.
:::

:::counterexample[원에서 직선으로]
$\mathbb{T}$와 $\mathbb{R}$의 리 대수는 둘 다 괄호가 $0$인 $1$차원 리 대수이지만, 리 군 준동형 $\mathbb{T} \to \mathbb{R}$는 자명한 것뿐입니다. 상이 $\mathbb{R}$의 콤팩트한 부분군이어서 $\{0\}$이기 때문입니다. 그래서 동형사상 $\theta$는 준동형으로 올라가지 않습니다. (3)의 국소 준동형은 있습니다. $1$ 가까이에서 $e^{it}$를 $t$로 보내는 사상입니다.
:::

:::counterexample[SO(3) 에서 SU(2) 로]
$\mathfrak{so}(3)$에서 $\mathfrak{su}(2)$로 가는 동형사상 $\theta = \operatorname{Lie}(\Phi_{\mathrm{rot}})^{-1}$([[su2-and-so3-lie-algebras|𝔰𝔲(2) 와 𝔰𝔬(3)]]의 (3))을 봅시다. $d_e\varphi = \theta$인 준동형 $\varphi : \operatorname{SO}(3) \to \operatorname{SU}(2)$가 있다면 $\varphi \circ \Phi_{\mathrm{rot}}$의 미분은 항등사상이고 $\operatorname{SU}(2)$는 연결이므로 $\varphi \circ \Phi_{\mathrm{rot}}$는 항등사상입니다. 그런데 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (3)에 의해 $\Phi_{\mathrm{rot}}(-I_2) = \Phi_{\mathrm{rot}}(I_2)$이므로 모순입니다.
:::

## 확인 질문

:::check[(1)의 (i)에서 $H$가 연결이라는 가정을 빼면 무엇이 잘못되는가?]
전사가 아닐 수 있습니다. 포함사상 $(0, \infty) \to GL_1(\mathbb{R})$은 미분이 동형사상이지만 $-1$이 상에 들지 않으므로 피복 사상이 아닙니다.
:::

:::check[(4)에서 단일연결 대신 연결만 가정하면 성립하는가?]
성립하지 않습니다. $\mathbb{T}$와 $\mathbb{R}$, $\operatorname{SU}(2)$와 $\operatorname{SO}(3)$은 저마다 연결이고 리 대수가 동형이지만 리 군으로서 동형이 아닙니다.
:::
