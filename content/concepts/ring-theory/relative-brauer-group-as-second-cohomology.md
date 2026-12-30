---
title: 2차 코호몰로지와 브라우어 군
title_en: The Relative Brauer Group as Second Cohomology
aliases: [상대 브라우어 군, 2차 코호몰로지와 브라우어 군, 교차곱의 텐서곱, relative Brauer group, second Galois cohomology]
kind: theorem
field: ring-theory
msc: ["16K50", "12G05"]
level: undergrad
summary: 교차곱 대수의 텐서곱은 두 코사이클의 곱이 정하는 교차곱 위의 행렬환이다. 이것으로 체의 곱셈군의 2차 코호몰로지 군이, 그 체에서 분해되는 중심 단순 대수의 류로 이루어진 브라우어 군의 부분군과 동형임을 증명한다.
requires: [independence-of-field-automorphisms, crossed-product-algebra, cohomology-groups-of-a-group, brauer-group, base-change-and-splitting, tensor-product-of-algebras, matrix-ring-over-a-ring, crossed-products-and-factor-sets, group-order-annihilates-cohomology, brauer-group-examples, quaternion]
sources:
  - ref: chen-brauer-group-of-rational-numbers
    loc: "Lemma 4.1.11, Corollary 4.1.12, pp.22–24; Lemma 3.2.4, Corollary 3.2.5, p.17"
    checked: original
    note: "출처의 Lemma 4.1.11 이 (1), Corollary 4.1.12 가 (2)이다. 출처는 정규 기저 정리와 퍼스 분해를 다른 책에서 가져와 멱등원을 얻고 자기준동형환으로 행렬환을 알아본다. 이 항목은 멱등원을 L ⊗ L 과 함수의 환의 동형으로 얻고, 1 ⊗ v_τ 로 행렬단위를 직접 적는다. a ↦ (a ⊗ 1)p, u_σ ↦ (u_σ ⊗ v_σ)p 로 정하는 준동형은 출처와 같다. 이 항목은 (3)을 (2)와 유한군의 위수가 코호몰로지를 없앤다는 것에서 이끌어 낸다. 예시 '실수와 복소수'의 브라우어 군과, 사원수 둘의 텐서곱이 4 × 4 행렬환이라는 것은 출처의 Corollary 3.2.5 와 Lemma 3.2.4 이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이고 $n = |G| = [L : k]$라 하자. $f \in Z^2(G, L^{\times})$에 대한 $(L, G, f)$는 [[crossed-product-algebra|교차곱 대수]]의 것이고, $H^2(G, L^{\times})$과 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. $L^{\times}$을 곱 표기로 쓰므로 $H^2(G, L^{\times})$의 연산은 $[f][f'] = [ff']$이다. $ff'$은 값마다의 곱이다. 브라우어 류 $[A]$와 $\operatorname{Br}(k)$는 [[brauer-group|브라우어 군]]의 것이고, 포함 함수 $\eta : k \to L$이 정하는 준동형 $\operatorname{Br}(\eta) : \operatorname{Br}(k) \to \operatorname{Br}(L)$은 [[base-change-and-splitting|스칼라 확대와 브라우어 군]]의 것이다. 그 핵 $\operatorname{Ker} \operatorname{Br}(\eta)$는 $L$이 분해하는 $k$ 위의 중심 단순 대수의 류 전체이다.

1. (교차곱의 텐서곱) $f, f' \in Z^2(G, L^{\times})$이면 $k$-대수로서
   $$
   \begin{aligned}
   &(L, G, f) \otimes_k (L, G, f') \\
   &\quad \cong M_{n \times n}\bigl((L, G, ff')\bigr)
   \end{aligned}
   $$
   이다.
2. (2차 코호몰로지) $[f]$를 $[(L, G, f)]$로 보내는 함수
   $$
   H^2(G, L^{\times}) \to \operatorname{Ker} \operatorname{Br}(\eta)
   $$
   는 잘 정의되는 군의 동형사상이다.
3. (위수) $\alpha \in \operatorname{Ker} \operatorname{Br}(\eta)$이면 $\alpha^n = 1$이다.
:::

:::english
Let $(L, G, k)$ be the setting of the entry on independence of field automorphisms and $n = |G| = [L : k]$. For $f \in Z^2(G, L^{\times})$, $(L, G, f)$ is that of the entry on crossed product algebras, and $H^2(G, L^{\times})$ and $[f]$ are those of the entry on cohomology groups. As $L^{\times}$ is written multiplicatively, the operation of $H^2(G, L^{\times})$ is $[f][f'] = [ff']$ with the pointwise product $ff'$. Brauer classes $[A]$ and $\operatorname{Br}(k)$ are those of the entry on the Brauer group, and $\operatorname{Br}(\eta) : \operatorname{Br}(k) \to \operatorname{Br}(L)$ is the homomorphism given by the inclusion $\eta : k \to L$. Its kernel $\operatorname{Ker} \operatorname{Br}(\eta)$ consists of the classes of the central simple algebras over $k$ that $L$ splits.

1. (Tensor products of crossed products) For $f, f' \in Z^2(G, L^{\times})$ we have, as $k$-algebras,
   $$
   \begin{aligned}
   &(L, G, f) \otimes_k (L, G, f') \\
   &\quad \cong M_{n \times n}\bigl((L, G, ff')\bigr).
   \end{aligned}
   $$
2. (Second cohomology) Sending $[f]$ to $[(L, G, f)]$ gives a well-defined isomorphism of groups
   $$
   H^2(G, L^{\times}) \to \operatorname{Ker} \operatorname{Br}(\eta).
   $$
3. (Orders) If $\alpha \in \operatorname{Ker} \operatorname{Br}(\eta)$, then $\alpha^n = 1$.
:::

## 직관

브라우어 군의 원소는 대수의 류이고 곱셈은 텐서곱입니다. $2$차 코호몰로지의 원소는 함수의 류이고 곱셈은 값의 곱입니다. (2)는 $L$이 분해하는 대수만 보면 이 둘이 같은 군이라고 말합니다. 대수를 텐서곱하는 큰 계산이 $L^{\times}$의 원소를 곱하는 계산으로 바뀝니다.

핵심은 (1)입니다. $(L, G, f) \otimes_k (L, G, f')$ 안에는 $L$이 두 벌 들어 있습니다. 두 벌은 서로 다르지만, $L \otimes_k L$이 $L$을 $n$개 늘어놓은 것이므로 두 벌이 같아지는 칸이 하나 있습니다. 그 칸을 골라내는 멱등원을 $p$라 하면, $p$가 자른 조각에서는 $u_{\sigma} \otimes v_{\sigma}$가 $L$을 $\sigma$로 움직이고 두 코사이클이 곱해집니다. 나머지 칸들은 $p$의 칸과 모양이 같으므로 전체는 이 조각 위의 $n \times n$ 행렬환입니다.

## 증명

:::idea
$L \otimes_k L$을 함수의 환으로 보고 한 점에서만 $1$인 멱등원 $p$를 잡는다. $1 \otimes v_{\tau}$로 $p$를 옮겨 행렬단위를 만들고, $p$가 주는 환이 $(L, G, ff')$임을 보인다. (2)의 전사는 스콜렘–뇌터 정리로 얻은 교차곱 꼴이다.
:::

:::hint
$(1 \otimes b)p = (b \otimes 1)p$이므로 $(a \otimes b)p = (ab \otimes 1)p$이다.
:::

:::hint
$1 \otimes v_{\tau}$로 켤레를 취하면 $L \otimes_k L$의 원소에 대응하는 함수 $x$는 $\rho$에서의 값이 $x(\rho\tau)$인 함수로 바뀐다.
:::

:::proof
**(1)** $A = (L, G, f)$, $B = (L, G, f')$, $C = A \otimes_k B$라 하고, $A$와 $B$의 원소 $u_{\sigma}$를 각각 $u_{\sigma}$, $v_{\sigma}$로 쓴다. $e$는 $G$의 항등원이다. [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (2)의 (iii)에 의해 $L \otimes_k L$은 $C$의 부분대수이다. 체의 자기동형의 독립성과 고정체 위의 차수의 (4)의 동형사상을 $t : L \otimes_k L \to \operatorname{Map}(G, L)$이라 하자. $t(a \otimes b)(\rho) = a\rho(b)$이다. $\tau \in G$마다 $t(p_{\tau})$가 $\tau$에서 $1$, 나머지에서 $0$인 $p_{\tau} \in L \otimes_k L$을 잡고 $p = p_e$라 하자. $p_{\tau}p_{\tau} = p_{\tau}$이고, $\tau \ne \rho$이면 $p_{\tau}p_{\rho} = 0$이며 $\sum_{\tau \in G} p_{\tau} = 1$이다.

*(가) $a, b \in L$이면 $(a \otimes b)p = (ab \otimes 1)p$이다.* $t$로 보내면 양쪽은 모두 $e$에서 $ab$, 나머지에서 $0$이다.

*(나) $(u_{\sigma} \otimes v_{\sigma})p = p(u_{\sigma} \otimes v_{\sigma})$이다.* $a, b \in L$이면 $u_{\sigma}au_{\sigma}^{-1} = \sigma(a)$이고 $v_{\sigma}bv_{\sigma}^{-1} = \sigma(b)$이다. 따라서 $x \in L \otimes_k L$을 $(u_{\sigma} \otimes v_{\sigma})x(u_{\sigma} \otimes v_{\sigma})^{-1}$로 보내는 함수는 $a \otimes b$를 $\sigma(a) \otimes \sigma(b)$로 보낸다.
$$
\begin{aligned}
t(\sigma(a) \otimes \sigma(b))(\rho) &= \sigma(a)\,\rho(\sigma(b)) \\
&= \sigma\bigl(t(a \otimes b)(\sigma^{-1}\rho\sigma)\bigr)
\end{aligned}
$$
이고 양쪽은 덧셈을 보존하므로, $x = p$의 상은 $t$에 의한 값이 $\sigma^{-1}\rho\sigma = e$인 $\rho$, 곧 $\rho = e$에서 $1$이고 나머지에서 $0$이다. 그것은 $p$이다.

*(다) $w_{\tau} = 1 \otimes v_{\tau}$이면 $w_{\tau}pw_{\tau}^{-1} = p_{\tau^{-1}}$이다.* $w_{\tau}(a \otimes b)w_{\tau}^{-1} = a \otimes \tau(b)$이고
$$
\begin{aligned}
t(a \otimes \tau(b))(\rho) &= a\,(\rho\tau)(b) \\
&= t(a \otimes b)(\rho\tau)
\end{aligned}
$$
이므로, $w_{\tau}pw_{\tau}^{-1}$은 $t$에 의한 값이 $\rho\tau = e$인 $\rho = \tau^{-1}$에서 $1$, 나머지에서 $0$이다.

*(라) 행렬단위.* $\tau, \tau' \in G$에 대하여 $E_{\tau, \tau'} = w_{\tau}pw_{\tau'}^{-1}$이라 하자. (다)에 의해
$$
\begin{aligned}
pw_{\tau'}^{-1}w_{\rho}p &= w_{\tau'}^{-1}(w_{\tau'}pw_{\tau'}^{-1}) \\
&\qquad \cdot (w_{\rho}pw_{\rho}^{-1})w_{\rho} \\
&= w_{\tau'}^{-1}p_{\tau'^{-1}}p_{\rho^{-1}}w_{\rho}
\end{aligned}
$$
이다. $\tau' \ne \rho$이면 이것은 $0$이고, $\tau' = \rho$이면 $w_{\rho}^{-1}p_{\rho^{-1}}w_{\rho} = p$이다. 따라서 $E_{\tau, \tau'}E_{\rho, \rho'}$은 $\tau' = \rho$이면 $E_{\tau, \rho'}$이고 아니면 $0$이다. 또 $\sum_{\tau} E_{\tau, \tau} = \sum_{\tau} p_{\tau^{-1}} = 1$이다. $G$의 원소를 $e$부터 차례로 $1, \dots, n$으로 번호 붙이면 $E_{\tau, \tau'}$은 $C$의 $n \times n$ 행렬단위이고, (다)에 의해 첫 원소는 $E_{e, e} = p_e = p$이다. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (7)의 (ii)와 (8)에 의해 $k$-대수로서
$$
C \cong M_{n \times n}(pCp)
$$
이다. $\dim_k C = n^4$이므로 $\dim_k pCp = n^2$이다. $pCp$의 단위원은 $p$이다.

*(마) $pCp \cong (L, G, ff')$이다.* $\varphi(a) = (a \otimes 1)p$, $V_{\sigma} = (u_{\sigma} \otimes v_{\sigma})p$로 두자. $L \otimes_k L$이 가환이므로 $\varphi(a) = p(a \otimes 1)p$이고, $\varphi$는 $k$-대수 준동형 $L \to pCp$이다. (나)에 의해 $V_{\sigma} = p(u_{\sigma} \otimes v_{\sigma})p$는 $pCp$의 원소이고 $(u_{\sigma} \otimes v_{\sigma})^{-1}p$를 역원으로 갖는 가역원이다. $a \in L$이면
$$
\begin{aligned}
V_{\sigma}\varphi(a) &= (u_{\sigma}a \otimes v_{\sigma})p \\
&= (\sigma(a) \otimes 1)(u_{\sigma} \otimes v_{\sigma})p \\
&= \varphi(\sigma(a))V_{\sigma}
\end{aligned}
$$
이다. $s = f(\sigma, \tau)$, $s' = f'(\sigma, \tau)$라 하면 (나)와 (가)에 의해
$$
\begin{aligned}
V_{\sigma}V_{\tau} &= (u_{\sigma}u_{\tau} \otimes v_{\sigma}v_{\tau})p \\
&= (s \otimes s')(u_{\sigma\tau} \otimes v_{\sigma\tau})p \\
&= (s \otimes s')p(u_{\sigma\tau} \otimes v_{\sigma\tau})p \\
&= (ss' \otimes 1)p(u_{\sigma\tau} \otimes v_{\sigma\tau})p \\
&= \varphi(ss')V_{\sigma\tau}
\end{aligned}
$$
이다. $\dim_k pCp = n^2$이므로 교차곱 대수의 (3)에 의해 $(L, G, ff') \cong pCp$이다. (라)와 함께 (1)을 얻는다.

**(2)** 교차곱 대수의 (4)와 스칼라 확대와 브라우어 군의 (1)의 (ii)에 의해 $[(L, G, f)] \in \operatorname{Ker} \operatorname{Br}(\eta)$이다. $[f] = [f']$이면 [[crossed-products-and-factor-sets|교차곱과 인자계]]의 (1)에 의해 두 교차곱이 동형이므로 류가 같다. 곧 함수는 잘 정의된다. (1)과 브라우어 군의 (1)의 (ii), (3)에 의해
$$
\begin{aligned}
[(L, G, f)][(L, G, f')] &= [(L, G, ff')]
\end{aligned}
$$
이므로 준동형이다.

*단사.* $[(L, G, f)] = [(L, G, f')]$이라 하자. 두 대수의 차원이 모두 $n^2$이므로 브라우어 군의 (4)의 (ii)에 의해 둘은 동형이고, 교차곱과 인자계의 (1)에 의해 $[f] = [f']$이다.

*전사.* $\alpha \in \operatorname{Ker} \operatorname{Br}(\eta)$이고 $\alpha = [A]$라 하자. $L$은 $A$를 분해하고 $[L : k] = n$이므로, 스칼라 확대와 브라우어 군의 (3)에 의해 $[A'] = \alpha$이고 $\deg A' = n$인 $k$ 위의 중심 단순 대수 $A'$과 $k$-대수 준동형 $L \to A'$이 있다. 교차곱과 인자계의 (2)의 (ii)에 의해 $A' \cong (L, G, f)$인 $f \in Z^2(G, L^{\times})$이 있으므로 $\alpha = [(L, G, f)]$이다.

**(3)** [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (2)를 곱 표기로 쓰면 모든 $\xi \in H^2(G, L^{\times})$에서 $\xi^n = 1$이다. (2)를 쓰면 된다.
:::

## 예시와 반례

:::example[실수와 복소수]
$L = \mathbb{C}$이고 $G$가 항등함수와 켤레복소수로 이루어지면 $k$는 실수인 복소수 전체입니다. $\operatorname{Br}(\mathbb{C})$의 원소는 하나이므로 $\operatorname{Ker} \operatorname{Br}(\eta) = \operatorname{Br}(k)$입니다. [[brauer-group-examples|브라우어 군의 예]]의 (3)에 의해 이 군은 원소가 둘이고, 따라서 $H^2(G, \mathbb{C}^{\times})$도 원소가 둘입니다. 항등원이 아닌 원소에는 [[quaternion|사원수]]가 대응합니다.
:::

:::example[멱등원 $p$를 적어 보기]
앞의 예에서 $L \otimes_k L$의 원소 $p = \tfrac{1}{2}(1 \otimes 1 - i \otimes i)$를 봅시다. $t(p)$의 값은 $e$에서 $\tfrac{1}{2}(1 - i \cdot i) = 1$, 켤레복소수에서 $\tfrac{1}{2}(1 - i \cdot \overline{i}) = 0$입니다. $A$와 $B$가 모두 사원수이면 $V = (\mathbf{j} \otimes \mathbf{j})p$의 제곱은 $((-1) \otimes (-1))p = p$입니다. $p$가 자른 조각에서는 $-1$ 두 개가 곱해져 $1$이 되고, 사원수 둘의 텐서곱은 $M_{4 \times 4}(k)$와 동형입니다.
:::

:::counterexample[행렬환을 빼고 말할 수 없다]
$n \ge 2$이면 $(L, G, f) \otimes_k (L, G, f')$은 $(L, G, ff')$과 동형이 아닙니다. 차원이 $n^4$과 $n^2$으로 다르기 때문입니다. 두 대수가 같아지는 것은 브라우어 류에서입니다.
:::

:::counterexample[$L$이 분해하지 않는 대수]
핵 대신 $\operatorname{Br}(k)$ 전체를 쓸 수는 없습니다. $k = L$이고 $G$가 항등함수만으로 이루어지면 $H^2(G, L^{\times})$은 원소가 하나이고 $\operatorname{Br}(\eta)$는 항등함수입니다. $k = \mathbb{R}$이면 $\operatorname{Br}(\mathbb{R})$의 원소는 둘이므로 $H^2$과 원소의 개수가 다릅니다.
:::

## 확인 질문

:::check[$(L, G, f)$의 브라우어 류의 역원에 대응하는 코사이클은 무엇인가?]
$f^{-1}$입니다. $[f][f^{-1}] = 1$이고, 교차곱과 인자계의 (3)에서 $(L, G, f)$의 반대환이 $(L, G, f^{-1})$과 동형인 것과 맞습니다.
:::

:::check[$k$ 위의 중심 나눗셈대수 $D$를 $L$이 분해하고 $n$이 홀수이면 $D \cong D^{\mathrm{op}}$일 수 있는가?]
$D \cong D^{\mathrm{op}}$이면 $[D]^2 = 1$이고 (3)에 의해 $[D]^n = 1$이므로 $[D] = 1$입니다. 따라서 $D = k$일 때뿐입니다.
:::
