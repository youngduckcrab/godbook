---
title: 교차곱과 인자계
title_en: Crossed Products and Factor Sets
aliases: [교차곱의 동형, 교차곱과 인자계, 스콜렘 뇌터 정리와 코사이클, crossed products and factor sets]
kind: theorem
field: ring-theory
msc: ["16K50", "16S35", "12G05"]
level: undergrad
summary: 두 교차곱 대수가 동형인 것은 정확히 두 2-코사이클의 코호몰로지류가 같을 때이다. 체를 포함하고 차수가 그 체의 차수와 같은 중심 단순 대수는 모두 교차곱이며, 코사이클은 스콜렘–뇌터 정리로 얻는다.
requires: [independence-of-field-automorphisms, crossed-product-algebra, cohomology-groups-of-a-group, central-simple-algebra, splitting-by-a-finite-extension, center-and-opposite-ring, low-degree-cocycles, skolem-noether-theorem, maximal-subfields, quaternion]
sources:
  - ref: chen-brauer-group-of-rational-numbers
    loc: "Corollary 4.1.8, p.21; Theorem 4.1.10, p.22; Theorem 3.2.3 의 증명, p.17"
    checked: original
    note: "출처의 Theorem 4.1.10 이 (1)이고 증명이 같다. Corollary 4.1.8 은 갈루아 확대 L 이 분해하는 중심 나눗셈대수 D 가 어떤 교차곱과 브라우어 동치라는 것이며, 그 증명의 뒷부분에서 스콜렘–뇌터 정리로 u_σ 를 얻는다. (2)는 그 부분을 L 을 포함하고 차수가 [L : k] 인 중심 단순 대수의 말로 적은 것이다. 출처는 u_στ = γ u_σu_τ 로 쓰지만 이 항목은 교차곱의 곱셈과 맞게 v_σv_τ = f v_στ 로 쓴다. 예시 '부호를 양수로 바꾸기'에서 u_σ 에 스칼라를 곱해 제곱을 −1 로 맞추는 것은 출처가 Theorem 3.2.3 의 증명에서 j 를 고치는 것과 같다. 이 항목은 (3)을 u_σ 의 역원으로 직접 계산해 증명한다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이고 $n = |G| = [L : k]$라 하자. $f, f' \in Z^2(G, L^{\times})$에 대한 $(L, G, f)$와 그 원소 $u_{\sigma}$, 그리고 $L \subseteq (L, G, f)$로 보는 약속은 [[crossed-product-algebra|교차곱 대수]]의 것이다. $[f] \in H^2(G, L^{\times})$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고 $f^{-1}$은 값마다의 역원이다. 중심 단순 대수와 $\deg$는 [[central-simple-algebra|중심 단순 대수]]와 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이며, 반대환 $A^{\mathrm{op}}$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

1. (동형일 조건) 다음은 서로 동치이다.
   - (가) $[f] = [f']$이다.
   - (나) $L$의 원소를 모두 고정하는 $k$-대수의 동형사상 $(L, G, f) \to (L, G, f')$이 있다.
   - (다) $k$-대수로서 $(L, G, f) \cong (L, G, f')$이다.
2. (교차곱으로 적기) $A$가 $k$ 위의 중심 단순 대수이고 $\deg A = n$이며 $\varphi : L \to A$가 $k$-대수 준동형이라 하자.
   - (i) $\sigma \in G$마다, 모든 $a \in L$에서 $v\varphi(a)v^{-1} = \varphi(\sigma(a))$인 $v \in A^{\times}$가 있다. $v$가 그런 원소이면 그런 원소 전체는 $\{\varphi(c)v : c \in L^{\times}\}$이다.
   - (ii) $\sigma$마다 (i)의 원소 $v_{\sigma}$를 하나씩 정하자. $v_{\sigma}v_{\tau} = \varphi(f(\sigma, \tau))v_{\sigma\tau}$인 함수 $f : G \times G \to L^{\times}$이 정확히 하나 있고, $f \in Z^2(G, L^{\times})$이다. $a \in L$을 $\varphi(a)$로, $u_{\sigma}$를 $v_{\sigma}$로 보내는 $k$-대수의 동형사상 $(L, G, f) \to A$가 있다.
   - (iii) (ii)의 류 $[f]$는 $\varphi$와 $v_{\sigma}$를 정하는 방법에 상관없고 $A$로 정해진다.
3. (반대환) $k$-대수로서 $(L, G, f)^{\mathrm{op}} \cong (L, G, f^{-1})$이다.
:::

:::english
Let $(L, G, k)$ be the setting of the entry on independence of field automorphisms and $n = |G| = [L : k]$. For $f, f' \in Z^2(G, L^{\times})$, the algebra $(L, G, f)$, its elements $u_{\sigma}$ and the inclusion $L \subseteq (L, G, f)$ are those of the entry on crossed product algebras. $[f] \in H^2(G, L^{\times})$ is the cohomology class, and $f^{-1}$ is the pointwise inverse. Central simple algebras, $\deg$ and the opposite ring $A^{\mathrm{op}}$ are those of their entries.

1. (Isomorphism) The following are equivalent.
   - (a) $[f] = [f']$.
   - (b) There is an isomorphism of $k$-algebras $(L, G, f) \to (L, G, f')$ fixing every element of $L$.
   - (c) $(L, G, f) \cong (L, G, f')$ as $k$-algebras.
2. (Writing an algebra as a crossed product) Let $A$ be a central simple algebra over $k$ with $\deg A = n$, and let $\varphi : L \to A$ be a homomorphism of $k$-algebras.
   - (i) For each $\sigma \in G$ there is $v \in A^{\times}$ with $v\varphi(a)v^{-1} = \varphi(\sigma(a))$ for all $a \in L$. If $v$ is one such element, then the set of all of them is $\{\varphi(c)v : c \in L^{\times}\}$.
   - (ii) Fix an element $v_{\sigma}$ as in (i) for each $\sigma$. There is exactly one function $f : G \times G \to L^{\times}$ with $v_{\sigma}v_{\tau} = \varphi(f(\sigma, \tau))v_{\sigma\tau}$, and $f \in Z^2(G, L^{\times})$. There is an isomorphism of $k$-algebras $(L, G, f) \to A$ sending $a \in L$ to $\varphi(a)$ and $u_{\sigma}$ to $v_{\sigma}$.
   - (iii) The class $[f]$ in (ii) does not depend on $\varphi$ or on the choice of the $v_{\sigma}$; it is determined by $A$.
3. (Opposite) $(L, G, f)^{\mathrm{op}} \cong (L, G, f^{-1})$ as $k$-algebras.
:::

## 직관

교차곱에서 $u_{\sigma}$는 "$L$을 $\sigma$로 움직이는 원소"입니다. 그런 원소는 $L^{\times}$의 원소를 곱하는 만큼 자유롭게 바꿀 수 있고, $u_{\sigma}$를 $c(\sigma)u_{\sigma}$로 바꾸면 $f$는 $c$의 코경계만큼 바뀝니다. 그래서 대수가 기억하는 것은 $f$가 아니라 그 류입니다.

거꾸로 중심 단순 대수 $A$ 안에 $L$이 알맞은 크기로 들어 있으면, 스콜렘–뇌터 정리가 $L$을 $\sigma$로 움직이는 원소를 찾아 줍니다. $L$을 $A$에 넣는 두 방법 $\varphi$와 $\varphi \circ \sigma$가 켤레라는 말이기 때문입니다. $\sigma$마다 하나씩 고르면 곱의 어긋남이 코사이클이 되고, 그것으로 만든 교차곱이 $A$ 전체를 채웁니다.

## 증명

:::idea
(1)의 (다)에서 (나)로 갈 때, 동형이 $L$을 움직였으면 스콜렘–뇌터 정리로 얻은 켤레를 이어 $L$을 제자리로 돌린다. (2)는 그 정리를 $\varphi$와 $\varphi \circ \sigma$에 쓴 것이다.
:::

:::hint
$v$와 $v'$이 $L$을 똑같이 $\sigma$로 움직이면 $v'v^{-1}$은 $L$의 모든 원소와 교환한다.
:::

:::proof
**(1)** $A = (L, G, f)$, $A' = (L, G, f')$이고 그 원소를 $u_{\sigma}$, $u'_{\sigma}$로 쓴다.

*(가)이면 (나)이다.* [[low-degree-cocycles|낮은 차수의 코사이클]]의 (5)에 의해 함수 $c : G \to L^{\times}$이 있어 모든 $\sigma$, $\tau$에서
$$
\begin{aligned}
&f(\sigma, \tau) \\
&\quad = \sigma(c(\tau))\,c(\sigma\tau)^{-1}c(\sigma)\,f'(\sigma, \tau)
\end{aligned}
$$
이다. $v_{\sigma} = c(\sigma)u'_{\sigma} \in A'$은 가역원이고 $v_{\sigma}a = \sigma(a)v_{\sigma}$이며
$$
\begin{aligned}
v_{\sigma}v_{\tau} &= c(\sigma)\sigma(c(\tau))f'(\sigma, \tau)u'_{\sigma\tau} \\
&= f(\sigma, \tau)\,c(\sigma\tau)u'_{\sigma\tau} \\
&= f(\sigma, \tau)v_{\sigma\tau}
\end{aligned}
$$
이다. 교차곱 대수의 (3)을 포함 함수 $L \to A'$에 쓰면 (나)의 동형사상을 얻는다.

*(나)이면 (다)이다.* 분명하다.

*(다)이면 (나)이다.* $\Phi : A \to A'$이 $k$-대수의 동형사상이라 하자. $L$은 체이므로 단순환이다. 포함 함수 $L \to A'$과 $\Phi$를 $L$로 제한한 함수는 둘 다 $k$-대수 준동형이므로, [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (1)의 (i)에 의해 모든 $a \in L$에서 $a = w\Phi(a)w^{-1}$인 $w \in A'^{\times}$가 있다. $x$를 $w\Phi(x)w^{-1}$로 보내는 함수는 $L$의 원소를 모두 고정하는 $k$-대수의 동형사상 $A \to A'$이다.

*(나)이면 (가)이다.* $\Psi : A \to A'$이 (나)의 동형사상이고 $v_{\sigma} = \Psi(u_{\sigma})$라 하자. $v_{\sigma}$와 $u'_{\sigma}$는 가역원이고 모든 $a \in L$에서 $v_{\sigma}a = \sigma(a)v_{\sigma}$, $u'_{\sigma}a = \sigma(a)u'_{\sigma}$이다. 따라서 $v_{\sigma}u'^{-1}_{\sigma}$는 모든 $\sigma(a)$와, 곧 $L$의 모든 원소와 교환한다. 교차곱 대수의 (2)에 의해 $v_{\sigma} = c(\sigma)u'_{\sigma}$인 $c(\sigma) \in L^{\times}$이 있다. $u_{\sigma}u_{\tau} = f(\sigma, \tau)u_{\sigma\tau}$에 $\Psi$를 쓰면
$$
\begin{aligned}
&c(\sigma)\sigma(c(\tau))f'(\sigma, \tau)u'_{\sigma\tau} \\
&\quad = f(\sigma, \tau)c(\sigma\tau)u'_{\sigma\tau}
\end{aligned}
$$
이므로 $f$와 $f'$은 $c$의 코경계만큼 다르고 $[f] = [f']$이다.

**(2)** *(i)* $\varphi$와 $\varphi \circ \sigma$는 $k$-대수 준동형 $L \to A$이다. $\sigma$가 $k$의 원소를 고정하기 때문이다. 스콜렘–뇌터 정리의 (1)의 (i)에 의해 $v$가 있다. (ii)에 의해 $v' \in A^{\times}$도 그런 원소인 것은 정확히 $v^{-1}v' \in C_A(\varphi(L))$일 때이다. $\varphi(L)$은 $A$의 부분체이고 $[\varphi(L) : k] = n = \deg A$이므로 [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (1)의 (ii)에 의해 $C_A(\varphi(L)) = \varphi(L)$이다. 따라서 $v' = v\varphi(b)$($b \in L^{\times}$)이고, 이것은 $\varphi(\sigma(b))v$이다. $b$가 $L^{\times}$ 전체를 움직이면 $\sigma(b)$도 그렇다.

*(ii)* $G$가 유한집합이므로 $v_{\sigma}$는 유한 번 정하면 된다. $v_{\sigma}v_{\tau}$와 $v_{\sigma\tau}$는 모두 $\sigma\tau$에 대한 (i)의 원소이므로 $f(\sigma, \tau) \in L^{\times}$이 정확히 하나 있다. $v_{\sigma}\varphi(b) = \varphi(\sigma(b))v_{\sigma}$이므로
$$
\begin{aligned}
(v_{\sigma}v_{\tau})v_{\rho} &= \varphi\bigl(f(\sigma, \tau)f(\sigma\tau, \rho)\bigr)v_{\sigma\tau\rho}, \\
v_{\sigma}(v_{\tau}v_{\rho}) &= \varphi\bigl(\sigma(f(\tau, \rho))f(\sigma, \tau\rho)\bigr)v_{\sigma\tau\rho}
\end{aligned}
$$
이다. $v_{\sigma\tau\rho}$가 가역원이고 $\varphi$가 단사이므로 $f$는 $2$-코사이클이다. $\dim_k A = n^2$이므로 교차곱 대수의 (3)에 의해 동형사상이 있다.

*(iii)* $\varphi$와 $v_{\sigma}$를 달리 정해 얻은 코사이클을 $f'$이라 하면 $(L, G, f) \cong A \cong (L, G, f')$이므로 (1)에 의해 $[f] = [f']$이다.

**(3)** $A = (L, G, f)$이고 $A^{\mathrm{op}}$의 곱을 $x \ast y = yx$로 쓰자. $L$은 가환이므로 포함 함수 $L \to A^{\mathrm{op}}$는 $k$-대수 준동형이다. $v_{\sigma} = u_{\sigma}^{-1}$로 두면 $a \in L$에서
$$
\begin{aligned}
v_{\sigma} \ast a &= au_{\sigma}^{-1} = u_{\sigma}^{-1}\sigma(a) \\
&= \sigma(a) \ast v_{\sigma}, \\
v_{\sigma} \ast v_{\tau} &= u_{\tau}^{-1}u_{\sigma}^{-1} = (f(\sigma, \tau)u_{\sigma\tau})^{-1} \\
&= u_{\sigma\tau}^{-1}f(\sigma, \tau)^{-1} \\
&= f(\sigma, \tau)^{-1} \ast v_{\sigma\tau}
\end{aligned}
$$
이다. $f^{-1} \in Z^2(G, L^{\times})$이므로 교차곱 대수의 (3)에 의해 $(L, G, f^{-1}) \cong A^{\mathrm{op}}$이다.
:::

## 예시와 반례

:::example[부호를 양수로 바꾸기]
$L = \mathbb{C}$, $G = \{e, \sigma\}$, $\sigma$가 켤레복소수이고, $f(\sigma, \sigma) = a$, 나머지 값이 $1$인 $f$를 봅시다. $a$는 $0$이 아닌 실수입니다. $u_{\sigma}$를 $cu_{\sigma}$로 바꾸면 $a$는 $c\overline{c}\,a$가 됩니다. $c\overline{c}$는 양수이면 무엇이든 될 수 있으므로 $a$를 $1$이나 $-1$로 만들 수 있고, 부호는 바꿀 수 없습니다. 두 부호는 실수 위의 $2 \times 2$ 행렬환과 [[quaternion|사원수]]입니다.
:::

:::example[행렬환 안의 체]
$A = M_{n \times n}(k)$이고 $L$의 $k$ 위의 기저를 정해, $a \in L$을 곱하는 함수의 행렬을 $\varphi(a)$라 합시다. $v_{\sigma}$로는 $\sigma$의 행렬을 쓸 수 있고, 이때 $v_{\sigma}v_{\tau} = v_{\sigma\tau}$이므로 (2)의 류는 $1$입니다. (iii)에 의해 $L$을 행렬환에 어떻게 넣어도 류는 $1$입니다.
:::

:::counterexample[차수가 맞지 않을 때]
(2)에서 $\deg A = n$이라는 가정을 뺄 수 없습니다. $L = \mathbb{C}$이고 $k$가 실수인 복소수 전체이면 $n = 2$입니다. $A = M_{4 \times 4}(k)$는 $L$을 부분체로 포함하지만 $16$차원이므로 $4$차원인 교차곱과 동형이 아닙니다. 그래도 $A$의 브라우어 류는 $M_{2 \times 2}(k)$와 같습니다.
:::

:::counterexample[$L$을 고정하지 않는 동형]
(다)의 동형사상이 처음부터 $L$을 고정한다고 할 수는 없습니다. 사원수를 복소수의 교차곱으로 보고, $w = 1 + \mathbf{j}$에 대하여 $x$를 $wxw^{-1}$로 보내는 자기동형을 봅시다. $w\mathbf{i}w^{-1} = -\mathbf{k}$이므로 이 자기동형은 $L$을 고정하지 않을 뿐 아니라 $L$을 $L$로 보내지도 않습니다. $w^{-1}$로 켤레를 한 번 더 취하면 $L$이 제자리로 돌아옵니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 $v_e$를 $1$로 정하면 $f$는 어떤 코사이클인가?]
$v_ev_{\tau} = v_{\tau}$이고 $v_{\sigma}v_e = v_{\sigma}$이므로 $f(e, \tau) = f(\sigma, e) = 1$입니다. 곧 정규화된 코사이클입니다.
:::

:::check[$f$의 값이 모두 $1$이거나 $-1$이면 $(L, G, f)$와 그 반대환은 어떤 관계인가?]
$f^{-1} = f$이므로 (3)에 의해 $k$-대수로서 동형입니다.
:::
