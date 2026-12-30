---
title: 교차곱 대수
title_en: Crossed Product Algebras
aliases: [교차곱 대수, 교차곱, 인자계로 만든 대수, crossed product algebra, crossed product]
kind: definition
field: ring-theory
msc: ["16K50", "16S35", "12G05"]
level: undergrad
summary: 체의 자기동형의 유한군과 체의 곱셈군에 값을 갖는 2-코사이클로 대수를 만든다. 결합법칙은 코사이클 조건과 같은 말이고, 이 대수는 고정체 위의 중심 단순 대수로서 처음의 체가 이것을 분해한다.
requires: [independence-of-field-automorphisms, field, center-and-opposite-ring, central-simple-algebra, splitting-by-a-finite-extension, low-degree-cocycles, maximal-subfields, endomorphism-ring-of-a-left-module, quaternion, group-algebra]
sources:
  - ref: chen-brauer-group-of-rational-numbers
    loc: "Definition 4.1.5–Theorem 4.1.7, pp.20–21"
    checked: original
    note: "출처는 인자계 γ 로 형식적인 일차결합 Σ a_σu_σ 의 대수를 정하고, 결합법칙은 직접 확인할 수 있다고만 적은 뒤, 중심 단순 대수라는 것, C(L) = L, L 이 분해한다는 것, 차원을 증명한다. (2)의 증명은 출처와 같은 줄거리이다. 이 항목은 정규화하지 않은 코사이클에서 단위원과 L 의 포함을 적고 결합법칙을 계산한다. (3)은 출처가 증명 안에서 쓰는 준동형을 진술로 적은 것이고, (5)는 (3)에서 얻는다. 출처는 교차곱을 (G, L, γ) 로 쓴다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(L, G, k)$가 [[independence-of-field-automorphisms|체의 자기동형의 독립성과 고정체 위의 차수]]의 설정이라 하자. 곧 $L$은 [[field|체]], $G$는 $\operatorname{Aut}(L)$의 유한 부분군, $k = L^G$이다. $n = |G| = [L : k]$이고 $e$는 $G$의 항등원이다. $k$-대수와 $k \subseteq Z(A)$로 보는 약속, 중심화 $C_A(\cdot)$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 중심 단순 대수는 [[central-simple-algebra|중심 단순 대수]], 차수 $\deg$와 분해하는 체는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이다. $f \in Z^2(G, L^{\times})$이라 하자. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (5)에 의해 이것은 함수 $f : G \times G \to L^{\times}$이 모든 $\sigma, \tau, \rho \in G$에서
$$
\begin{aligned}
&\sigma(f(\tau, \rho))\,f(\sigma, \tau\rho) \\
&\quad = f(\sigma\tau, \rho)\,f(\sigma, \tau)
\end{aligned}
$$
를 만족한다는 뜻이다. $f(e, e) = 1$이라고 가정하지 않는다.

**교차곱 대수.** 함수 $G \to L$ 전체의 집합에 값마다의 덧셈과 $L$의 원소배를 준 $L$ 위의 벡터공간을 생각하고, $\sigma$에서 $1$, 나머지에서 $0$인 함수를 $u_{\sigma}$로 쓰자. 그 원소는 $a_{\sigma} \in L$에 대한 $\sum_{\sigma \in G} a_{\sigma}u_{\sigma}$로 정확히 한 가지로 적힌다. 여기에 두 자리에서 각각 덧셈을 보존하고
$$
(a u_{\sigma})(b u_{\tau}) = a\,\sigma(b)\,f(\sigma, \tau)\,u_{\sigma\tau}
$$
인 곱셈을 준 것을 $L$, $G$, $f$의 **교차곱 대수**(crossed product algebra)라 하고 $(L, G, f)$로 쓴다.

다음이 성립한다. $A = (L, G, f)$이다.

1. (대수)
   - (i) $A$는 단위원이 $1_A = f(e, e)^{-1}u_e$인 환이다. $a \in L$을 $a\,1_A$로 보내는 함수 $L \to A$는 단사이고 $1$을 $1_A$로 보내는 환 준동형이다. 앞으로 이것으로 $L \subseteq A$로 본다. $L$의 원소를 왼쪽에서 곱하는 것은 위의 $L$의 원소배와 같다.
   - (ii) 모든 $a \in L$, $\sigma, \tau \in G$에서
     $$
     \begin{aligned}
     u_{\sigma}a &= \sigma(a)u_{\sigma}, \\
     u_{\sigma}u_{\tau} &= f(\sigma, \tau)u_{\sigma\tau}
     \end{aligned}
     $$
     이고 $u_{\sigma}$는 $A$의 가역원이다.
   - (iii) $k$는 $A$의 중심에 포함되고, $A$는 $k$-대수로서 $\dim_k A = n^2$이다.
2. (중심 단순 대수) $C_A(L) = L$이고, $A$는 $k$ 위의 중심 단순 대수이며 $\deg A = n$이다.
3. (교차곱에서 나가는 준동형) $B$가 $k$-대수이고 $\varphi : L \to B$가 $k$-대수 준동형이며, $\sigma \in G$마다 정해진 가역원 $v_{\sigma} \in B$가 모든 $a \in L$, $\sigma, \tau \in G$에서
   $$
   \begin{aligned}
   v_{\sigma}\varphi(a) &= \varphi(\sigma(a))v_{\sigma}, \\
   v_{\sigma}v_{\tau} &= \varphi(f(\sigma, \tau))v_{\sigma\tau}
   \end{aligned}
   $$
   를 만족한다고 하자. 그러면 $a \in L$을 $\varphi(a)$로, $u_{\sigma}$를 $v_{\sigma}$로 보내는 $k$-대수 준동형 $A \to B$가 정확히 하나 있고 단사이다. $\dim_k B = n^2$이면 이것은 동형사상이다.
4. (분해) $L$과 포함 함수 $k \to L$은 $A$를 분해한다.
5. (자명한 코사이클) 모든 값이 $1$인 $f$에 대하여 $k$-대수로서 $(L, G, f) \cong M_{n \times n}(k)$이다.
:::

:::english
Let $(L, G, k)$ be the setting of the entry on independence of field automorphisms: $L$ is a field, $G$ is a finite subgroup of $\operatorname{Aut}(L)$ and $k = L^G$. Put $n = |G| = [L : k]$ and let $e$ be the identity of $G$. Conventions on $k$-algebras, centralizers, central simple algebras, degrees and splitting are those of their entries. Let $f \in Z^2(G, L^{\times})$; that is, $f : G \times G \to L^{\times}$ satisfies
$$
\begin{aligned}
&\sigma(f(\tau, \rho))\,f(\sigma, \tau\rho) \\
&\quad = f(\sigma\tau, \rho)\,f(\sigma, \tau)
\end{aligned}
$$
for all $\sigma, \tau, \rho \in G$. We do not assume $f(e, e) = 1$.

**Crossed product algebra.** Take the vector space over $L$ of all functions $G \to L$, and write $u_{\sigma}$ for the function with value $1$ at $\sigma$ and $0$ elsewhere. Its elements are written uniquely as $\sum_{\sigma \in G} a_{\sigma}u_{\sigma}$ with $a_{\sigma} \in L$. With the multiplication that is additive in each variable and satisfies
$$
(a u_{\sigma})(b u_{\tau}) = a\,\sigma(b)\,f(\sigma, \tau)\,u_{\sigma\tau},
$$
it is called the **crossed product algebra** of $L$, $G$ and $f$ and is written $(L, G, f)$.

The following hold, with $A = (L, G, f)$.

1. (Algebra)
   - (i) $A$ is a ring with unity $1_A = f(e, e)^{-1}u_e$. The function $L \to A$ sending $a$ to $a\,1_A$ is an injective ring homomorphism sending $1$ to $1_A$. We use it to regard $L \subseteq A$. Left multiplication by elements of $L$ agrees with the scalar multiplication above.
   - (ii) For all $a \in L$ and $\sigma, \tau \in G$,
     $$
     \begin{aligned}
     u_{\sigma}a &= \sigma(a)u_{\sigma}, \\
     u_{\sigma}u_{\tau} &= f(\sigma, \tau)u_{\sigma\tau},
     \end{aligned}
     $$
     and $u_{\sigma}$ is a unit of $A$.
   - (iii) $k$ is contained in the center of $A$, and $A$ is a $k$-algebra with $\dim_k A = n^2$.
2. (Central simple) $C_A(L) = L$, and $A$ is a central simple algebra over $k$ with $\deg A = n$.
3. (Homomorphisms out of a crossed product) Let $B$ be a $k$-algebra, $\varphi : L \to B$ a homomorphism of $k$-algebras, and let units $v_{\sigma} \in B$, one for each $\sigma \in G$, satisfy
   $$
   \begin{aligned}
   v_{\sigma}\varphi(a) &= \varphi(\sigma(a))v_{\sigma}, \\
   v_{\sigma}v_{\tau} &= \varphi(f(\sigma, \tau))v_{\sigma\tau}
   \end{aligned}
   $$
   for all $a \in L$ and $\sigma, \tau \in G$. Then there is exactly one homomorphism of $k$-algebras $A \to B$ sending $a \in L$ to $\varphi(a)$ and $u_{\sigma}$ to $v_{\sigma}$, and it is injective. If $\dim_k B = n^2$, it is an isomorphism.
4. (Splitting) $L$ with the inclusion $k \to L$ splits $A$.
5. (Trivial cocycle) If all values of $f$ are $1$, then $(L, G, f) \cong M_{n \times n}(k)$ as $k$-algebras.
:::

## 직관

체 $L$에 자기동형을 원소로 끼워 넣고 싶다고 합시다. $\sigma$마다 기호 $u_{\sigma}$를 두고, $u_{\sigma}$가 $L$의 원소를 지나갈 때 $\sigma$를 한 번 적용하게 하면 됩니다. 이것이 $u_{\sigma}a = \sigma(a)u_{\sigma}$입니다. 남은 것은 $u_{\sigma}u_{\tau}$입니다. 이것도 $L$의 원소를 지나갈 때 $\sigma\tau$를 적용하므로 $u_{\sigma\tau}$와 $L$의 원소배만큼 다를 수 있고, 그 차이를 적은 것이 $f(\sigma, \tau)$입니다.

아무 함수나 $f$로 쓸 수는 없습니다. 기호 세 개를 어느 쪽부터 곱해도 같아야 하는데, 그 조건을 적으면 $2$-코사이클 조건이 그대로 나옵니다. 군의 확대에서 단면의 어긋남이 코사이클인 것과 같은 계산입니다.

이렇게 만든 대수는 $L$이 아주 크게 들어 있는 중심 단순 대수입니다. $L$의 원소 모두와 교환하는 원소가 $L$ 말고는 없습니다. $u_{\sigma}$가 $L$을 실제로 움직이기 때문입니다.

## 증명

:::idea
결합법칙은 $au_{\sigma}$, $bu_{\tau}$, $cu_{\rho}$의 곱을 두 가지로 계산해 견준다. 단순하다는 것은 영이 아닌 계수가 가장 적은 원소를 아이디얼에서 골라 $L$의 원소로 만드는 것이다.
:::

:::hint
$f(e, \tau) = f(e, e)$이고 $f(\sigma, e) = \sigma(f(e, e))$이다.
:::

:::proof
**(1)** 곱셈이 두 자리에서 덧셈을 보존하므로 결합법칙은 $au_{\sigma}$, $bu_{\tau}$, $cu_{\rho}$에서 보면 된다.
$$
\begin{aligned}
&\bigl((au_{\sigma})(bu_{\tau})\bigr)(cu_{\rho}) \\
&\quad = a\,\sigma(b)\,(\sigma\tau)(c) \\
&\qquad \cdot f(\sigma, \tau)f(\sigma\tau, \rho)\,u_{\sigma\tau\rho}, \\
&(au_{\sigma})\bigl((bu_{\tau})(cu_{\rho})\bigr) \\
&\quad = a\,\sigma(b)\,(\sigma\tau)(c) \\
&\qquad \cdot \sigma(f(\tau, \rho))f(\sigma, \tau\rho)\,u_{\sigma\tau\rho}
\end{aligned}
$$
이고 두 값은 코사이클 조건에 의해 같다.

$c = f(e, e)$라 하자. 낮은 차수의 코사이클의 (2)를 곱 표기로 쓰면 $f(e, \tau) = c$, $f(\sigma, e) = \sigma(c)$이다. 따라서 $a, b \in L$에서
$$
\begin{aligned}
(a c^{-1}u_e)(bu_{\tau}) &= ac^{-1}b\,f(e, \tau)u_{\tau} \\
&= ab\,u_{\tau}, \\
(bu_{\sigma})(ac^{-1}u_e) &= b\,\sigma(a)\sigma(c)^{-1}f(\sigma, e)u_{\sigma} \\
&= b\,\sigma(a)u_{\sigma}
\end{aligned}
$$
이다. $a = 1$로 두면 $1_A = c^{-1}u_e$가 단위원이다. 첫 식은 $a1_A$를 왼쪽에서 곱하는 것이 $a$배임을 말하고, $(a1_A)(b1_A) = ab1_A$이다. $a1_A = ac^{-1}u_e$이므로 $a$를 $a1_A$로 보내는 함수는 단사이다. 이로써 (i)이 성립한다. 둘째 식에서 $b = 1$로 두면 $u_{\sigma}a = \sigma(a)u_{\sigma}$이고, $u_{\sigma}u_{\tau} = f(\sigma, \tau)u_{\sigma\tau}$는 정의이다. $u_{\sigma}u_{\sigma^{-1}} = f(\sigma, \sigma^{-1})u_e = f(\sigma, \sigma^{-1})\,c\,1_A$는 $L^{\times}$의 원소이고 가역원이다. $\sigma$를 $\sigma^{-1}$로 바꾸면 $u_{\sigma^{-1}}u_{\sigma}$도 가역원이다. 따라서 $u_{\sigma}$는 오른쪽 역원과 왼쪽 역원을 가지므로 가역원이다. 이로써 (ii)가 성립한다.

$a \in k$이면 $\sigma(a) = a$이므로 $a$는 모든 $bu_{\sigma}$와 교환한다. $A$는 $L$ 위에서 $n$차원이고 $L$은 $k$ 위에서 $n$차원이므로, $L$의 $k$ 위의 기저 $b_1, \dots, b_n$에 대하여 $b_iu_{\sigma}$ $n^2$개가 $A$의 $k$ 위의 기저이다.

**(2)** $x = \sum_{\sigma} a_{\sigma}u_{\sigma}$가 $C_A(L)$에 속한다고 하자. 모든 $a \in L$에서 $ax = xa$이므로 $a\,a_{\sigma} = a_{\sigma}\sigma(a)$이다. $\sigma \ne e$이면 $\sigma(a) \ne a$인 $a$가 있으므로 $a_{\sigma} = 0$이다. 따라서 $x = a_eu_e \in L$이다. $L$은 가환이므로 $C_A(L) = L$이다. $x \in Z(A)$이면 $x \in L$이고 $\sigma(x)u_{\sigma} = u_{\sigma}x = xu_{\sigma}$이므로 $\sigma(x) = x$이다. 모든 $\sigma$에서 그러하므로 $x \in k$이고, (1)과 함께 $Z(A) = k$이다.

$I$가 $A$의 양쪽 아이디얼이고 $I \ne \{0\}$이라 하자. $I$의 $0$이 아닌 원소 가운데 $0$이 아닌 계수의 개수가 가장 적은 것 $x = \sum_{\sigma} a_{\sigma}u_{\sigma}$를 하나 잡고 $a_{\tau} \ne 0$이라 하자. (1)의 (ii)에 의해 $u_{\sigma}u_{\tau}^{-1}$은 $u_{\sigma\tau^{-1}}$에 $L^{\times}$의 원소를 곱한 것이다. 따라서 $xu_{\tau}^{-1} \in I$는 $0$이 아닌 계수의 개수가 $x$와 같고 $u_e$의 계수가 $0$이 아니다. 이것을 다시 $x$라 하자. $a \in L$이면 $ax - xa \in I$이고 그 $u_{\sigma}$의 계수는 $(a - \sigma(a))a_{\sigma}$이다. $u_e$의 계수가 $0$이 되므로 $0$이 아닌 계수의 개수가 더 적고, $ax - xa = 0$이다. 곧 $x \in C_A(L) = L$이다. $x \ne 0$이므로 $x$는 가역원이고 $I = A$이다. 따라서 $A$는 단순환이고 $k$ 위의 중심 단순 대수이다. $\dim_k A = n^2$이므로 $\deg A = n$이다.

**(3)** 그런 준동형은 $\sum_{\sigma} a_{\sigma}u_{\sigma}$를 $\sum_{\sigma} \varphi(a_{\sigma})v_{\sigma}$로 보내야 하므로 하나뿐이다. 이 식으로 $\Phi : A \to B$를 정하면 덧셈을 보존하고
$$
\begin{aligned}
&\varphi(a)v_{\sigma}\varphi(b)v_{\tau} \\
&\quad = \varphi(a\,\sigma(b)f(\sigma, \tau))v_{\sigma\tau}
\end{aligned}
$$
이므로 곱셈을 보존한다. $v_ev_e = \varphi(f(e, e))v_e$이고 $v_e$가 가역원이므로 $v_e = \varphi(f(e, e))$이다. 따라서 $a \in L$에서 $\Phi(a) = \varphi(af(e, e)^{-1})v_e = \varphi(a)$이고, 특히 $\Phi(1_A) = 1$이며 $\Phi$는 $k$-대수 준동형이다. $\Phi$의 핵은 $1_A$를 갖지 않는 양쪽 아이디얼이고 $A$가 단순환이므로 $\{0\}$이다. $\dim_k B = n^2 = \dim_k A$이면 단사인 $\Phi$는 전단사이다.

**(4)** $L$은 $A$의 부분체이고 $[L : k] = n = \deg A$이다. [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (2)를 쓰면 된다.

**(5)** $B$를 $k$ 위의 벡터공간 $L$의 $k$-선형사상 $L \to L$ 전체의 $k$-대수라 하자. [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (iii), (4)의 (iii), (6)에 의해 $B \cong M_{n \times n}(k)$이다. $\varphi(a)$를 $a$를 곱하는 함수, $v_{\sigma} = \sigma$로 두자. $\sigma(ax) = \sigma(a)\sigma(x)$이므로 $v_{\sigma}\varphi(a) = \varphi(\sigma(a))v_{\sigma}$이고 $v_{\sigma}v_{\tau} = v_{\sigma\tau}$이다. $\dim_k B = n^2$이므로 (3)에 의해 $(L, G, f) \cong B$이다.
:::

## 예시와 반례

:::example[사원수]
$L = \mathbb{C}$이고 $G = \{e, \sigma\}$에서 $\sigma$가 켤레복소수라 합시다. $k$는 실수인 복소수 전체입니다. $f(\sigma, \sigma) = -1$이고 나머지 값이 $1$인 $f$는 $2$-코사이클입니다. $u_e = 1$, $u = u_{\sigma}$로 쓰면 $ui = -iu$이고 $u^2 = -1$입니다. $(\mathbb{C}, G, f)$의 $k$ 위의 기저는 $1, i, u, iu$이고, $u$를 $\mathbf{j}$로 읽으면 [[quaternion|사원수]]의 곱셈입니다. $f(\sigma, \sigma) = 1$로 바꾸면 $(u - 1)(u + 1) = 0$이 되어 나눗셈환이 아니고, (5)에 의해 실수 위의 $2 \times 2$ 행렬환과 동형입니다.
:::

:::example[정규화하지 않은 코사이클]
$G = \{e\}$이면 $L = k$이고 $2$-코사이클은 값 $c = f(e, e) \in k^{\times}$ 하나로 정해집니다. $c$가 무엇이든 조건을 만족합니다. $(k, \{e\}, f)$에서는 $u_eu_e = cu_e$이므로 단위원은 $u_e$가 아니라 $c^{-1}u_e$이고, 대수로는 $k$와 같습니다.
:::

:::counterexample[코사이클이 아닌 함수]
첫 예에서 $f(\sigma, \sigma) = i$로 두면 결합법칙이 깨집니다. $(uu)u = iu$이지만 $u(uu) = ui = -iu$입니다. 결합법칙에는 $f(\sigma, \sigma)$가 $\sigma$로 고정된다는 조건이 필요합니다.
:::

:::counterexample[자기동형이 아니면]
(2)는 서로 다른 $\sigma$가 $L$에서 서로 다르게 움직인다는 데 기댑니다. $G = \{e, \sigma\}$의 두 원소가 모두 $L$에 항등함수로 작용하게 하고 $f = 1$로 두면, 같은 곱셈의 식은 $L$ 위의 [[group-algebra|군대수]]를 줍니다. 이것은 가환환이고 $(u_{\sigma} - 1)(u_{\sigma} + 1) = 0$이므로 체가 아니어서 단순환이 아닙니다.
:::

## 확인 질문

:::check[$u_{\sigma}^{-1}$을 $u_{\sigma^{-1}}$로 적어 보라.]
$u_{\sigma^{-1}}u_{\sigma} = f(\sigma^{-1}, \sigma)f(e, e)$이므로 $u_{\sigma}^{-1} = f(\sigma^{-1}, \sigma)^{-1}f(e, e)^{-1}u_{\sigma^{-1}}$입니다. $f(e, e)$는 $u_e$가 단위원이 아닐 때의 보정입니다.
:::

:::check[$A$의 원소 $x$가 $L$의 원소를 $\sigma$로 움직인다면, 곧 모든 $a \in L$에서 $xa = \sigma(a)x$이면 $x$는 어떤 꼴인가?]
$xu_{\sigma}^{-1}$이 $L$의 모든 원소와 교환하므로 (2)에 의해 $L$에 속합니다. 따라서 $x = cu_{\sigma}$($c \in L$)입니다.
:::
