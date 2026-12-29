---
title: 뱀 보조정리
title_en: Snake Lemma
aliases: [뱀 도표, 핵과 여핵의 완전열, 준동형의 여핵, 뱀 준동형, snake lemma, kernel-cokernel sequence, cokernel of a homomorphism]
kind: lemma
field: ring-theory
msc: ["13C05", "18G35"]
level: undergrad
summary: "행이 완전한 가환 그림에서 세로 준동형 α, β, γ 의 핵과 여핵은 준동형 δ : Ker γ → Coker α 로 이어져 Ker α → Ker β → Ker γ → Coker α → Coker β → Coker γ 가 완전하다. δ 는 원상을 골라 정하지 않고 하나로 정해지는 잉여류로 정하며, 그림 사이의 사상과 바꿔 쓸 수 있다."
requires: [function, injective-surjective-bijective, integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, quotient-module, first-isomorphism-theorem-for-modules, matrix-over-a-ring, matrix-of-homomorphism-of-free-modules, cokernel-of-a-matrix, exact-sequence-of-modules]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Snake lemma 절(Section 07JV), Lemma 07JW, algebra.tex:295–335"
    checked: original
    note: "출처는 아벨군의 그림에서 진술하고, 사상을 ∂ : Ker(γ) → Coker(α) 로 쓴다. z 의 원상 y 를 고르고(원문 Choose) β(y) 가 U 의 원소 u 의 상임을 보여 ∂z 를 u 의 류로 정한 뒤, 완전성의 증명은 생략한다고 적는다. 이 항목은 R-가군에서 진술하고, δ 를 고른 원상으로 정하지 않고 모든 δ-쌍이 주는 하나뿐인 류로 정하며((3)), 완전성을 네 자리에서 원소로 증명한다((4)). (5)는 출처의 'Moreover' 부분이다."
  - ref: stacks-project-homology
    loc: "Abelian categories 절(Section 00ZX), Lemma 08N6, homology.tex:968–1009; Lemma 010H, 1011–1127; Lemma 08N7, 1129–1177"
    checked: original
    note: "출처는 아벨 범주에서 진술한다. Lemma 010H 는 δ 가 하나뿐이라는 것을 fibre product 와 pushout 을 쓴 그림으로 말하고 완전성을 증명한다. Lemma 08N6 은 δ 를 뺀 핵의 열과 여핵의 열의 완전성이고 (4)의 (i), (iv)에 해당한다. Lemma 08N7 은 (6)의 자연성이고 출처는 그 증명을 생략한다. 이 항목의 증명은 원소로 따라가므로 출처의 증명과 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군과 영가군은 그 항목의 것, $R$-준동형과 동형사상, 제한은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, 몫가군과 표준 준동형은 [[quotient-module|몫가군]]의 것, 완전하다는 말과 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 핵은 부분가군이므로 제한한 연산으로 $R$-가군으로 본다.

**여핵.** $\varphi : M \to N$이 $R$-준동형이면 몫가군
$$
\operatorname{Coker} \varphi = N/\operatorname{Ran} \varphi
$$
를 $\varphi$의 **여핵**(cokernel)이라 한다.

**뱀 그림.** $R$-가군과 $R$-준동형의 그림
$$
\begin{array}{ccccccc}
 & X & \xrightarrow{f} & Y & \xrightarrow{g} & Z & \to 0 \\
 & \Big\downarrow{\scriptstyle \alpha} & & \Big\downarrow{\scriptstyle \beta} & & \Big\downarrow{\scriptstyle \gamma} & \\
0 \to & U & \xrightarrow{h} & V & \xrightarrow{k} & W &
\end{array}
$$
이 다음 두 조건을 만족하면 **뱀 그림**이라 한다.

- (a) 두 행 $X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$과 $0 \to U \xrightarrow{h} V \xrightarrow{k} W$가 완전하다. 곧 $g$는 전사이고 $\operatorname{Ran} f = \operatorname{Ker} g$이며, $h$는 [[injective-surjective-bijective|단사]]이고 $\operatorname{Ran} h = \operatorname{Ker} k$이다.
- (b) $\beta \circ f = h \circ \alpha$이고 $\gamma \circ g = k \circ \beta$이다.

(2)–(5)와 (7)에서는 뱀 그림 하나가 주어졌다고 하자.

1. (여핵) $\varphi : M \to N$이 $R$-준동형이라 하자.
   - (i) $m$, $n$이 자연수이고 $A \in M_{m \times n}(R)$이면, [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 $T_A : R^n \to R^m$에 대하여 $\operatorname{Coker} T_A$는 [[cokernel-of-a-matrix|행렬의 여핵]] $\operatorname{Coker} A$와 같은 $R$-가군이다.
   - (ii) $\varphi$가 전사인 것은 정확히 $\operatorname{Coker} \varphi$가 영가군일 때이다.
   - (iii) $\pi : N \to \operatorname{Coker} \varphi$가 표준 준동형이면 $M \xrightarrow{\varphi} N \xrightarrow{\pi} \operatorname{Coker} \varphi \to 0$은 완전하다. 거꾸로 $M \xrightarrow{\varphi} N \xrightarrow{\psi} P \to 0$이 완전하면, 모든 $y \in N$에서 $y + \operatorname{Ran} \varphi$를 $\psi(y)$로 보내는 함수 $\operatorname{Coker} \varphi \to P$가 정확히 하나 있고, 그것은 동형사상이다.
2. (유도한 사상) $f(\operatorname{Ker} \alpha) \subseteq \operatorname{Ker} \beta$, $g(\operatorname{Ker} \beta) \subseteq \operatorname{Ker} \gamma$, $h(\operatorname{Ran} \alpha) \subseteq \operatorname{Ran} \beta$, $k(\operatorname{Ran} \beta) \subseteq \operatorname{Ran} \gamma$이다. 따라서 다음 네 $R$-준동형이 정해진다. $f$, $g$를 제한한
   $$
   \begin{aligned}
   f_0 &: \operatorname{Ker} \alpha \to \operatorname{Ker} \beta, \\
   g_0 &: \operatorname{Ker} \beta \to \operatorname{Ker} \gamma
   \end{aligned}
   $$
   와, 모든 $u \in U$, $v \in V$에서
   $$
   \begin{aligned}
   \bar{h}(u + \operatorname{Ran} \alpha) &= h(u) + \operatorname{Ran} \beta, \\
   \bar{k}(v + \operatorname{Ran} \beta) &= k(v) + \operatorname{Ran} \gamma
   \end{aligned}
   $$
   인 $\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta$, $\bar{k} : \operatorname{Coker} \beta \to \operatorname{Coker} \gamma$이다.
3. (뱀 준동형) $z \in \operatorname{Ker} \gamma$라 하자. $y \in Y$와 $u \in U$의 순서쌍 $(y, u)$로서 $g(y) = z$이고 $\beta(y) = h(u)$인 것을 $z$의 **$\delta$-쌍**이라 하자.
   - (i) $g(y) = z$인 $y \in Y$가 있고, 그런 $y$마다 $(y, u)$가 $z$의 $\delta$-쌍인 $u \in U$가 정확히 하나 있다.
   - (ii) $(y, u)$와 $(y', u')$이 둘 다 $z$의 $\delta$-쌍이면 $u + \operatorname{Ran} \alpha = u' + \operatorname{Ran} \alpha$이다.
   - (iii) 따라서 함수 $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$로서, 모든 $z \in \operatorname{Ker} \gamma$와 $z$의 모든 $\delta$-쌍 $(y, u)$에서 $\delta(z) = u + \operatorname{Ran} \alpha$인 것이 정확히 하나 있다. $\delta$는 $R$-준동형이다. 이것을 이 뱀 그림의 **뱀 준동형**이라 한다.
4. (핵과 여핵의 완전열) 다음 열은 완전하다.
   $$
   \begin{gathered}
   \operatorname{Ker} \alpha \xrightarrow{f_0} \operatorname{Ker} \beta \xrightarrow{g_0} \operatorname{Ker} \gamma \\
   \xrightarrow{\ \delta\ } \operatorname{Coker} \alpha \xrightarrow{\bar{h}} \operatorname{Coker} \beta \\
   \xrightarrow{\bar{k}} \operatorname{Coker} \gamma
   \end{gathered}
   $$
   곧 (i) $\operatorname{Ran} f_0 = \operatorname{Ker} g_0$, (ii) $\operatorname{Ran} g_0 = \operatorname{Ker} \delta$, (iii) $\operatorname{Ran} \delta = \operatorname{Ker} \bar{h}$, (iv) $\operatorname{Ran} \bar{h} = \operatorname{Ker} \bar{k}$이다.
5. (양 끝) $f$가 단사이면 $f_0$도 단사이고, $k$가 전사이면 $\bar{k}$도 전사이다. 따라서 $f$가 단사이고 $k$가 전사이면 (4)의 열의 왼쪽 끝과 오른쪽 끝에 $0$을 붙인 열도 완전하다.
6. (자연성) 뱀 그림이 둘 있다고 하자. 하나는 위의 기호로 쓰고 다른 하나는 모든 기호에 $'$을 붙여 쓴다. $R$-준동형 $\theta_X : X \to X'$, $\theta_Y : Y \to Y'$, $\theta_Z : Z \to Z'$, $\theta_U : U \to U'$, $\theta_V : V \to V'$, $\theta_W : W \to W'$이
   $$
   \begin{gathered}
   \theta_Y \circ f = f' \circ \theta_X, \\
   \theta_Z \circ g = g' \circ \theta_Y, \\
   \theta_V \circ h = h' \circ \theta_U, \\
   \theta_W \circ k = k' \circ \theta_V, \\
   \theta_U \circ \alpha = \alpha' \circ \theta_X, \\
   \theta_V \circ \beta = \beta' \circ \theta_Y, \\
   \theta_W \circ \gamma = \gamma' \circ \theta_Z
   \end{gathered}
   $$
   를 만족한다고 하자. 그러면 $\theta_X$, $\theta_Y$, $\theta_Z$의 제한 $\kappa_\alpha : \operatorname{Ker} \alpha \to \operatorname{Ker} \alpha'$, $\kappa_\beta : \operatorname{Ker} \beta \to \operatorname{Ker} \beta'$, $\kappa_\gamma : \operatorname{Ker} \gamma \to \operatorname{Ker} \gamma'$과, $u + \operatorname{Ran} \alpha$를 $\theta_U(u) + \operatorname{Ran} \alpha'$으로 보내는 $\lambda_\alpha : \operatorname{Coker} \alpha \to \operatorname{Coker} \alpha'$, 같은 꼴로 $\theta_V$, $\theta_W$가 정하는 $\lambda_\beta : \operatorname{Coker} \beta \to \operatorname{Coker} \beta'$, $\lambda_\gamma : \operatorname{Coker} \gamma \to \operatorname{Coker} \gamma'$이 있고 모두 $R$-준동형이며
   $$
   \begin{gathered}
   \lambda_\alpha \circ \delta = \delta' \circ \kappa_\gamma, \\
   \kappa_\beta \circ f_0 = f'_0 \circ \kappa_\alpha, \\
   \kappa_\gamma \circ g_0 = g'_0 \circ \kappa_\beta, \\
   \lambda_\beta \circ \bar{h} = \bar{h}' \circ \lambda_\alpha, \\
   \lambda_\gamma \circ \bar{k} = \bar{k}' \circ \lambda_\beta
   \end{gathered}
   $$
   이다.
7. (세로 사상 하나가 동형사상일 때)
   - (i) $\alpha$가 동형사상이면 $g_0 : \operatorname{Ker} \beta \to \operatorname{Ker} \gamma$는 동형사상이고 $\bar{k}$는 단사이다.
   - (ii) $\beta$가 동형사상이면 $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$는 동형사상이다.
   - (iii) $\gamma$가 동형사상이면 $\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta$는 동형사상이고 $f_0$은 전사이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules and zero modules are those of that entry; $R$-homomorphisms, isomorphisms and restrictions are those of the entry on module homomorphisms; $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images; quotient modules and canonical homomorphisms are those of the entry on quotient modules; exactness and exact sequences are those of the entry on exact sequences. A kernel is a submodule, and is regarded as an $R$-module with the restricted operations.

**Cokernel.** If $\varphi : M \to N$ is an $R$-homomorphism, the quotient module
$$
\operatorname{Coker} \varphi = N/\operatorname{Ran} \varphi
$$
is called the **cokernel** of $\varphi$.

**Snake diagram.** A diagram of $R$-modules and $R$-homomorphisms
$$
\begin{array}{ccccccc}
 & X & \xrightarrow{f} & Y & \xrightarrow{g} & Z & \to 0 \\
 & \Big\downarrow{\scriptstyle \alpha} & & \Big\downarrow{\scriptstyle \beta} & & \Big\downarrow{\scriptstyle \gamma} & \\
0 \to & U & \xrightarrow{h} & V & \xrightarrow{k} & W &
\end{array}
$$
is called a **snake diagram** if it satisfies the following two conditions.

- (a) The two rows $X \xrightarrow{f} Y \xrightarrow{g} Z \to 0$ and $0 \to U \xrightarrow{h} V \xrightarrow{k} W$ are exact; that is, $g$ is surjective and $\operatorname{Ran} f = \operatorname{Ker} g$, and $h$ is injective and $\operatorname{Ran} h = \operatorname{Ker} k$.
- (b) $\beta \circ f = h \circ \alpha$ and $\gamma \circ g = k \circ \beta$.

In (2)–(5) and (7) one snake diagram is given.

1. (Cokernels) Let $\varphi : M \to N$ be an $R$-homomorphism.
   - (i) If $m$, $n$ are natural numbers and $A \in M_{m \times n}(R)$, then for the homomorphism $T_A : R^n \to R^m$ of the entry on matrices of homomorphisms, $\operatorname{Coker} T_A$ is the same $R$-module as the cokernel $\operatorname{Coker} A$ of the matrix.
   - (ii) $\varphi$ is surjective exactly when $\operatorname{Coker} \varphi$ is a zero module.
   - (iii) If $\pi : N \to \operatorname{Coker} \varphi$ is the canonical homomorphism, then $M \xrightarrow{\varphi} N \xrightarrow{\pi} \operatorname{Coker} \varphi \to 0$ is exact. Conversely, if $M \xrightarrow{\varphi} N \xrightarrow{\psi} P \to 0$ is exact, there is exactly one function $\operatorname{Coker} \varphi \to P$ sending $y + \operatorname{Ran} \varphi$ to $\psi(y)$ for all $y \in N$, and it is an isomorphism.
2. (Induced maps) We have $f(\operatorname{Ker} \alpha) \subseteq \operatorname{Ker} \beta$, $g(\operatorname{Ker} \beta) \subseteq \operatorname{Ker} \gamma$, $h(\operatorname{Ran} \alpha) \subseteq \operatorname{Ran} \beta$ and $k(\operatorname{Ran} \beta) \subseteq \operatorname{Ran} \gamma$. Hence the following four $R$-homomorphisms are determined: the restrictions
   $$
   \begin{aligned}
   f_0 &: \operatorname{Ker} \alpha \to \operatorname{Ker} \beta, \\
   g_0 &: \operatorname{Ker} \beta \to \operatorname{Ker} \gamma
   \end{aligned}
   $$
   of $f$, $g$, and the maps $\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta$, $\bar{k} : \operatorname{Coker} \beta \to \operatorname{Coker} \gamma$ with
   $$
   \begin{aligned}
   \bar{h}(u + \operatorname{Ran} \alpha) &= h(u) + \operatorname{Ran} \beta, \\
   \bar{k}(v + \operatorname{Ran} \beta) &= k(v) + \operatorname{Ran} \gamma
   \end{aligned}
   $$
   for all $u \in U$, $v \in V$.
3. (The snake homomorphism) Let $z \in \operatorname{Ker} \gamma$. An ordered pair $(y, u)$ of $y \in Y$ and $u \in U$ with $g(y) = z$ and $\beta(y) = h(u)$ is called a **$\delta$-pair** of $z$.
   - (i) There is $y \in Y$ with $g(y) = z$, and for each such $y$ there is exactly one $u \in U$ such that $(y, u)$ is a $\delta$-pair of $z$.
   - (ii) If $(y, u)$ and $(y', u')$ are both $\delta$-pairs of $z$, then $u + \operatorname{Ran} \alpha = u' + \operatorname{Ran} \alpha$.
   - (iii) Hence there is exactly one function $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$ such that $\delta(z) = u + \operatorname{Ran} \alpha$ for every $z \in \operatorname{Ker} \gamma$ and every $\delta$-pair $(y, u)$ of $z$. $\delta$ is an $R$-homomorphism. It is called the **snake homomorphism** of the snake diagram.
4. (Exact sequence of kernels and cokernels) The following sequence is exact.
   $$
   \begin{gathered}
   \operatorname{Ker} \alpha \xrightarrow{f_0} \operatorname{Ker} \beta \xrightarrow{g_0} \operatorname{Ker} \gamma \\
   \xrightarrow{\ \delta\ } \operatorname{Coker} \alpha \xrightarrow{\bar{h}} \operatorname{Coker} \beta \\
   \xrightarrow{\bar{k}} \operatorname{Coker} \gamma
   \end{gathered}
   $$
   That is, (i) $\operatorname{Ran} f_0 = \operatorname{Ker} g_0$, (ii) $\operatorname{Ran} g_0 = \operatorname{Ker} \delta$, (iii) $\operatorname{Ran} \delta = \operatorname{Ker} \bar{h}$, (iv) $\operatorname{Ran} \bar{h} = \operatorname{Ker} \bar{k}$.
5. (The two ends) If $f$ is injective, so is $f_0$; if $k$ is surjective, so is $\bar{k}$. Hence if $f$ is injective and $k$ is surjective, the sequence of (4) with $0$ attached at its left end and at its right end is also exact.
6. (Naturality) Suppose two snake diagrams are given, one written with the symbols above and the other with $'$ attached to every symbol. Suppose $R$-homomorphisms $\theta_X : X \to X'$, $\theta_Y : Y \to Y'$, $\theta_Z : Z \to Z'$, $\theta_U : U \to U'$, $\theta_V : V \to V'$, $\theta_W : W \to W'$ satisfy
   $$
   \begin{gathered}
   \theta_Y \circ f = f' \circ \theta_X, \\
   \theta_Z \circ g = g' \circ \theta_Y, \\
   \theta_V \circ h = h' \circ \theta_U, \\
   \theta_W \circ k = k' \circ \theta_V, \\
   \theta_U \circ \alpha = \alpha' \circ \theta_X, \\
   \theta_V \circ \beta = \beta' \circ \theta_Y, \\
   \theta_W \circ \gamma = \gamma' \circ \theta_Z.
   \end{gathered}
   $$
   Then there are the restrictions $\kappa_\alpha : \operatorname{Ker} \alpha \to \operatorname{Ker} \alpha'$, $\kappa_\beta : \operatorname{Ker} \beta \to \operatorname{Ker} \beta'$, $\kappa_\gamma : \operatorname{Ker} \gamma \to \operatorname{Ker} \gamma'$ of $\theta_X$, $\theta_Y$, $\theta_Z$, the map $\lambda_\alpha : \operatorname{Coker} \alpha \to \operatorname{Coker} \alpha'$ sending $u + \operatorname{Ran} \alpha$ to $\theta_U(u) + \operatorname{Ran} \alpha'$, and the maps $\lambda_\beta : \operatorname{Coker} \beta \to \operatorname{Coker} \beta'$, $\lambda_\gamma : \operatorname{Coker} \gamma \to \operatorname{Coker} \gamma'$ determined in the same way by $\theta_V$, $\theta_W$; all are $R$-homomorphisms, and
   $$
   \begin{gathered}
   \lambda_\alpha \circ \delta = \delta' \circ \kappa_\gamma, \\
   \kappa_\beta \circ f_0 = f'_0 \circ \kappa_\alpha, \\
   \kappa_\gamma \circ g_0 = g'_0 \circ \kappa_\beta, \\
   \lambda_\beta \circ \bar{h} = \bar{h}' \circ \lambda_\alpha, \\
   \lambda_\gamma \circ \bar{k} = \bar{k}' \circ \lambda_\beta.
   \end{gathered}
   $$
7. (When one vertical map is an isomorphism)
   - (i) If $\alpha$ is an isomorphism, then $g_0 : \operatorname{Ker} \beta \to \operatorname{Ker} \gamma$ is an isomorphism and $\bar{k}$ is injective.
   - (ii) If $\beta$ is an isomorphism, then $\delta : \operatorname{Ker} \gamma \to \operatorname{Coker} \alpha$ is an isomorphism.
   - (iii) If $\gamma$ is an isomorphism, then $\bar{h} : \operatorname{Coker} \alpha \to \operatorname{Coker} \beta$ is an isomorphism and $f_0$ is surjective.
:::

## 직관

핵은 준동형이 없애는 것이고 여핵은 준동형이 채우지 못한 것입니다. 세로 준동형 셋의 핵은 핵끼리, 여핵은 여핵끼리 이어지리라는 것은 짐작할 만합니다. 뜻밖인 것은 오른쪽 위의 $\operatorname{Ker} \gamma$에서 왼쪽 아래의 $\operatorname{Coker} \alpha$로 가는 길이 있어 두 열이 하나로 붙는다는 것입니다. 그 길이 그림을 비스듬히 가로질러 내려가는 모양 때문에 뱀에 비유합니다.

길은 세 걸음입니다. $z \in \operatorname{Ker} \gamma$를 $g$를 거슬러 $y$로 옮기고, $\beta$로 내려오고, $h$를 거슬러 $u$로 옮깁니다. 첫 걸음에서 $y$는 여럿일 수 있습니다. 그런데 $y$를 $y + f(x)$로 바꾸면 $u$는 $u + \alpha(x)$로 바뀝니다. 달라지는 양이 정확히 $\operatorname{Ran} \alpha$의 원소이므로, $u$ 자신은 정해지지 않아도 $u + \operatorname{Ran} \alpha$는 정해집니다. 그래서 $y$를 고르는 규칙이 없어도 됩니다.

[[long-exact-homology-sequence|호몰로지의 긴 완전열]]의 연결 준동형도 같은 세 걸음이었습니다. $f$가 단사이고 $k$가 전사이면, 두 행의 짧은 완전열을 차수 $1$과 $0$에만 가군이 있는 사슬 복합체의 짧은 완전열로 볼 수 있습니다. 이때 차수 $1$의 호몰로지는 세로 준동형의 핵을 $\{0\}$으로 나눈 것이고 차수 $0$의 호몰로지는 여핵이며, $\delta$-쌍의 조건은 연결 쌍의 조건과 같은 두 등식입니다. 뱀 보조정리는 $f$가 단사라는 것과 $k$가 전사라는 것을 가정하지 않습니다.

## 증명

:::idea
원소를 화살표를 따라 옮기고, 완전성이 허락하는 곳에서 거슬러 옮긴다. 거슬러 옮길 때 생기는 여유는 늘 앞 가군에서 온 만큼이고, 그 여유를 여핵이 지운다.
:::

:::hint
$z \in \operatorname{Ker} \gamma$이고 $g(y) = z$이면 $k(\beta(y))$는 얼마인가? 그것이 $\beta(y)$에 대해 무엇을 말하는가?
:::

:::hint
$\delta(z) = 0$이면 $\delta$-쌍 $(y, u)$에서 $u = \alpha(x)$인 $x$가 있다. $y$를 어떻게 고치면 $\operatorname{Ker} \beta$에 드는가?
:::

:::proof
**1의 증명.** (i) 행렬의 여핵의 정의가 $\operatorname{Coker} A = R^m/\operatorname{Ran} T_A$이다. (ii) $\varphi$가 전사이면 $\operatorname{Coker} \varphi = N/N$은 몫가군의 (5)에 의해 영가군이다. 거꾸로 $N/\operatorname{Ran} \varphi$가 영가군이면 모든 $y \in N$에서 $y + \operatorname{Ran} \varphi$가 영원 $\operatorname{Ran} \varphi$이므로, 몫가군의 (2)에 의해 $y \in \operatorname{Ran} \varphi$이다. (iii) 몫가군의 (3)에 의해 $\pi$는 전사이고 $\operatorname{Ker} \pi = \operatorname{Ran} \varphi$이므로, 완전열의 정의와 가군의 완전열과 짧은 완전열의 (1)의 (ii)에 의해 앞의 열은 완전하다. 거꾸로 $M \xrightarrow{\varphi} N \xrightarrow{\psi} P \to 0$이 완전하면 같은 까닭으로 $\psi$는 전사이고 $\operatorname{Ker} \psi = \operatorname{Ran} \varphi$이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)와 (3)에 의해 그런 함수가 정확히 하나 있고 동형사상이다.

**2의 증명.** $x \in \operatorname{Ker} \alpha$이면 $\beta(f(x)) = h(\alpha(x)) = h(0) = 0$이고, $y \in \operatorname{Ker} \beta$이면 $\gamma(g(y)) = k(\beta(y)) = k(0) = 0$이다. $x \in X$이면 $h(\alpha(x)) = \beta(f(x)) \in \operatorname{Ran} \beta$이고, $y \in Y$이면 $k(\beta(y)) = \gamma(g(y)) \in \operatorname{Ran} \gamma$이다. 이것이 네 포함이다. $f_0$, $g_0$은 가군 준동형의 (5)의 (i), (ii)에 의해 $R$-준동형이고, $\bar{h}$, $\bar{k}$는 가군의 제1 동형 정리의 (4)의 (i)에 의해 정확히 하나씩 있으며 $R$-준동형이다.

**3의 증명.** (i) $g$가 전사이므로 $g(y) = z$인 $y$가 있다. 그런 $y$에서 $k(\beta(y)) = \gamma(g(y)) = \gamma(z) = 0$이므로 $\beta(y) \in \operatorname{Ker} k = \operatorname{Ran} h$이고, $\beta(y) = h(u)$인 $u \in U$가 있다. $h$가 단사이므로 그런 $u$는 하나뿐이다.

(ii) $g(y - y') = z - z = 0$이므로 $y - y' \in \operatorname{Ker} g = \operatorname{Ran} f$이고, $y - y' = f(x)$인 $x \in X$가 있다. 그러면
$$
\begin{aligned}
h(u - u') &= \beta(y) - \beta(y') \\
&= \beta(f(x)) = h(\alpha(x))
\end{aligned}
$$
이고 $h$가 단사이므로 $u - u' = \alpha(x) \in \operatorname{Ran} \alpha$이다. 몫가군의 (2)에 의해 두 잉여류는 같다.

(iii) (i)에 의해 $z$마다 $\delta$-쌍이 있고 (ii)에 의해 $u + \operatorname{Ran} \alpha$는 $\delta$-쌍에 관계없이 하나이므로, 그런 함수 $\delta$가 정확히 하나 있다. $z_1, z_2 \in \operatorname{Ker} \gamma$, $c \in R$이고 $(y_1, u_1)$, $(y_2, u_2)$가 각각 $z_1$, $z_2$의 $\delta$-쌍이라 하자. $g(cy_1 + y_2) = cz_1 + z_2$이고 $\beta(cy_1 + y_2) = ch(u_1) + h(u_2) = h(cu_1 + u_2)$이므로 $(cy_1 + y_2, cu_1 + u_2)$는 $cz_1 + z_2$의 $\delta$-쌍이다. 따라서 $\delta(cz_1 + z_2) = c\,\delta(z_1) + \delta(z_2)$이고, 가군 준동형의 (2)에 의해 $\delta$는 $R$-준동형이다.

**4의 증명.** (i) $x \in \operatorname{Ker} \alpha$이면 $g(f(x)) = 0$이므로 $\operatorname{Ran} f_0 \subseteq \operatorname{Ker} g_0$이다. 거꾸로 $y \in \operatorname{Ker} \beta$이고 $g(y) = 0$이면 $y \in \operatorname{Ker} g = \operatorname{Ran} f$이므로 $y = f(x)$인 $x \in X$가 있다. $h(\alpha(x)) = \beta(f(x)) = \beta(y) = 0$이고 $h$가 단사이므로 $\alpha(x) = 0$이다. 따라서 $x \in \operatorname{Ker} \alpha$이고 $y = f_0(x)$이다.

(ii) $y \in \operatorname{Ker} \beta$이면 $\beta(y) = 0 = h(0)$이므로 $(y, 0)$은 $g(y)$의 $\delta$-쌍이고 $\delta(g_0(y)) = 0 + \operatorname{Ran} \alpha$는 영원이다. 거꾸로 $z \in \operatorname{Ker} \gamma$이고 $\delta(z)$가 영원이라 하자. $z$의 $\delta$-쌍 $(y, u)$에서 $u \in \operatorname{Ran} \alpha$이므로 $u = \alpha(x)$인 $x \in X$가 있다. $y_1 = y - f(x)$로 두면 $\beta(y_1) = h(u) - h(\alpha(x)) = 0$이고 $g(y_1) = z - g(f(x)) = z$이다. 따라서 $y_1 \in \operatorname{Ker} \beta$이고 $z = g_0(y_1)$이다.

(iii) $z \in \operatorname{Ker} \gamma$이고 $(y, u)$가 그 $\delta$-쌍이면 $\bar{h}(\delta(z)) = h(u) + \operatorname{Ran} \beta = \beta(y) + \operatorname{Ran} \beta$는 영원이다. 거꾸로 $u \in U$이고 $\bar{h}(u + \operatorname{Ran} \alpha)$가 영원이면 $h(u) \in \operatorname{Ran} \beta$이므로 $h(u) = \beta(y)$인 $y \in Y$가 있다. $z = g(y)$로 두면 $\gamma(z) = k(\beta(y)) = k(h(u)) = 0$이므로 $z \in \operatorname{Ker} \gamma$이고 $(y, u)$는 $z$의 $\delta$-쌍이다. 따라서 $u + \operatorname{Ran} \alpha = \delta(z)$이다.

(iv) $u \in U$이면 $k(h(u)) = 0$이므로 $\bar{k}(\bar{h}(u + \operatorname{Ran} \alpha))$는 영원이다. 거꾸로 $v \in V$이고 $\bar{k}(v + \operatorname{Ran} \beta)$가 영원이면 $k(v) \in \operatorname{Ran} \gamma$이므로 $k(v) = \gamma(z)$인 $z \in Z$가 있고, $g$가 전사이므로 $z = g(y)$인 $y \in Y$가 있다. 그러면 $k(v) = \gamma(g(y)) = k(\beta(y))$이므로 $v - \beta(y) \in \operatorname{Ker} k = \operatorname{Ran} h$이고, $v - \beta(y) = h(u)$인 $u \in U$가 있다. 따라서 $v + \operatorname{Ran} \beta = h(u) + \operatorname{Ran} \beta = \bar{h}(u + \operatorname{Ran} \alpha)$이다.

**5의 증명.** $f_0$은 $f$를 제한한 것이므로 $f$가 단사이면 단사이다. $k$가 전사이면 가군의 제1 동형 정리의 (4)의 (i)에 의해 $\bar{k}$도 전사이다. 마지막 문장은 (4)와 가군의 완전열과 짧은 완전열의 (1)의 (i), (ii)에서 나온다.

**6의 증명.** $x \in \operatorname{Ker} \alpha$이면 $\alpha'(\theta_X(x)) = \theta_U(\alpha(x)) = 0$이고, $x \in X$이면 $\theta_U(\alpha(x)) = \alpha'(\theta_X(x)) \in \operatorname{Ran} \alpha'$이다. $\beta$와 $\theta_Y$, $\theta_V$, $\beta'$, 그리고 $\gamma$와 $\theta_Z$, $\theta_W$, $\gamma'$에 대해서도 나머지 두 세로 등식이 같은 계산을 준다. 따라서 가군 준동형의 (5)와 가군의 제1 동형 정리의 (4)의 (i)에 의해 여섯 $R$-준동형이 있다.

$z \in \operatorname{Ker} \gamma$이고 $(y, u)$가 그 $\delta$-쌍이면
$$
\begin{aligned}
g'(\theta_Y(y)) &= \theta_Z(g(y)) = \theta_Z(z), \\
\beta'(\theta_Y(y)) &= \theta_V(\beta(y)) \\
&= \theta_V(h(u)) = h'(\theta_U(u))
\end{aligned}
$$
이므로 $(\theta_Y(y), \theta_U(u))$는 둘째 뱀 그림에서 $\theta_Z(z)$의 $\delta$-쌍이다. 따라서 $\delta'(\kappa_\gamma(z)) = \theta_U(u) + \operatorname{Ran} \alpha' = \lambda_\alpha(\delta(z))$이다.

나머지 네 등식은 원소에서 확인한다. $x \in \operatorname{Ker} \alpha$이면 $\theta_Y(f(x)) = f'(\theta_X(x))$이고, $y \in \operatorname{Ker} \beta$이면 $\theta_Z(g(y)) = g'(\theta_Y(y))$이다. $u \in U$이면 $\lambda_\beta(\bar{h}(u + \operatorname{Ran} \alpha)) = \theta_V(h(u)) + \operatorname{Ran} \beta'$이고 $\bar{h}'(\lambda_\alpha(u + \operatorname{Ran} \alpha)) = h'(\theta_U(u)) + \operatorname{Ran} \beta'$인데, $\theta_V \circ h = h' \circ \theta_U$이므로 둘은 같다. $v \in V$이면 $\lambda_\gamma(\bar{k}(v + \operatorname{Ran} \beta)) = \theta_W(k(v)) + \operatorname{Ran} \gamma'$이고 $\bar{k}'(\lambda_\beta(v + \operatorname{Ran} \beta)) = k'(\theta_V(v)) + \operatorname{Ran} \gamma'$인데, $\theta_W \circ k = k' \circ \theta_V$이므로 둘은 같다.

**7의 증명.** 동형사상의 핵은 $\{0\}$이고([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)) 여핵은 (1)의 (ii)에 의해 영가군이다. 영가군에서 나가는 준동형의 상은 영원 하나이고, 영가군으로 가는 준동형의 핵은 정의역 전체이다.

(i) $\operatorname{Ker} \alpha = \{0\}$이므로 (4)의 (i)에 의해 $\operatorname{Ker} g_0 = \operatorname{Ran} f_0 = \{0\}$이고 $g_0$은 단사이다. $\operatorname{Coker} \alpha$가 영가군이므로 (4)의 (ii)에 의해 $\operatorname{Ran} g_0 = \operatorname{Ker} \delta = \operatorname{Ker} \gamma$이고 $g_0$은 전사이다. 또 (4)의 (iv)에 의해 $\operatorname{Ker} \bar{k} = \operatorname{Ran} \bar{h}$의 원소는 영원뿐이므로 $\bar{k}$는 단사이다.

(ii) $\operatorname{Ker} \beta = \{0\}$이므로 (4)의 (ii)에 의해 $\operatorname{Ker} \delta = \operatorname{Ran} g_0 = \{0\}$이고 $\delta$는 단사이다. $\operatorname{Coker} \beta$가 영가군이므로 (4)의 (iii)에 의해 $\operatorname{Ran} \delta = \operatorname{Ker} \bar{h} = \operatorname{Coker} \alpha$이고 $\delta$는 전사이다.

(iii) $\operatorname{Ker} \gamma = \{0\}$이므로 (4)의 (iii)에 의해 $\operatorname{Ker} \bar{h} = \operatorname{Ran} \delta$의 원소는 영원뿐이고 $\bar{h}$는 단사이다. $\operatorname{Coker} \gamma$가 영가군이므로 (4)의 (iv)에 의해 $\operatorname{Ran} \bar{h} = \operatorname{Ker} \bar{k} = \operatorname{Coker} \beta$이고 $\bar{h}$는 전사이다. 또 $g_0$은 영가군으로 가는 준동형이므로 (4)의 (i)에 의해 $\operatorname{Ran} f_0 = \operatorname{Ker} g_0 = \operatorname{Ker} \beta$이고 $f_0$은 전사이다.
:::

## 예시와 반례

:::example[짧은 완전열에 2를 곱하기]
$R = \mathbb{Z}$이고 $[a]$가 [[integers-modulo-n|법 2의 정수]]라 합시다. $f(x) = 2x$, $g(x) = [x]$로 정한 $0 \to \mathbb{Z} \xrightarrow{f} \mathbb{Z} \xrightarrow{g} \mathbb{Z}_2 \to 0$은 짧은 완전열입니다. $2x = 0$이면 $x = 0$이고, $g$는 전사이며, $[x] = [0]$인 것은 정확히 $x$가 짝수일 때이기 때문입니다. 두 행을 모두 이 열로 두고($h = f$, $k = g$) $\alpha$, $\beta$, $\gamma$를 모두 [[module-homomorphism-examples|2를 곱하는 사상]]으로 두면 뱀 그림이 됩니다. $2 \cdot 2x = 2 \cdot 2x$이고 $[2x] = 2[x]$입니다.

$\alpha$와 $\beta$는 단사이고 $\gamma$는 영 준동형입니다. 따라서 $\operatorname{Ker} \alpha = \operatorname{Ker} \beta = \{0\}$, $\operatorname{Ker} \gamma = \mathbb{Z}_2$, $\operatorname{Coker} \alpha = \operatorname{Coker} \beta = \mathbb{Z}/2\mathbb{Z}$, $\operatorname{Coker} \gamma = \mathbb{Z}_2/\{[0]\}$입니다. $z = [1]$이면 $y = 1$에서 $g(y) = z$이고 $\beta(y) = 2 = h(1)$이므로 $(1, 1)$이 $\delta$-쌍이고 $\delta([1]) = 1 + 2\mathbb{Z}$입니다. 원상을 $y = 3$으로 바꾸면 $\beta(3) = 6 = h(3)$이고 $3 + 2\mathbb{Z} = 1 + 2\mathbb{Z}$로 같습니다.

그래서 $\delta$는 동형사상입니다. $\bar{h}(u + 2\mathbb{Z}) = 2u + 2\mathbb{Z}$이므로 $\bar{h}$는 영 준동형이고, $\bar{k}(v + 2\mathbb{Z}) = [v] + \{[0]\}$은 동형사상입니다. $\operatorname{Ran} \delta = \operatorname{Ker} \bar{h}$는 전체이고 $\operatorname{Ran} \bar{h} = \operatorname{Ker} \bar{k}$는 영원 하나여서 (4)와 맞습니다.
:::

:::counterexample[$h$가 단사가 아닌 그림]
$R = \mathbb{Z}$, $X = Y = U = \mathbb{Z}$이고 $Z$, $V$, $W$는 영가군이라 합시다. $f$와 $\alpha$는 항등함수이고 나머지 준동형은 모두 영 준동형입니다. $\beta \circ f$와 $h \circ \alpha$는 둘 다 $V = \{0\}$으로 가므로 같고, $\gamma \circ g$와 $k \circ \beta$도 그렇습니다. 위의 행은 완전하고 $\operatorname{Ran} h = \{0\} = \operatorname{Ker} k$이지만, $h : \mathbb{Z} \to \{0\}$은 단사가 아닙니다.

이때 $\operatorname{Ker} \alpha = \{0\}$, $\operatorname{Ker} \beta = \mathbb{Z}$, $\operatorname{Ker} \gamma = \{0\}$입니다. $\operatorname{Ran} f_0 = \{0\}$인데 $\operatorname{Ker} g_0 = \mathbb{Z}$이므로 (4)의 (i)이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\alpha$와 $\gamma$가 단사이면 $\beta$도 단사인가?]
그렇습니다. $\operatorname{Ker} \alpha$와 $\operatorname{Ker} \gamma$가 $\{0\}$이므로 (4)의 (i)에 의해 $\operatorname{Ker} \beta = \operatorname{Ker} g_0 = \operatorname{Ran} f_0 = \{0\}$입니다.
:::

:::check[위 예시에서 2 대신 3을 곱하면 $\bar{h}$는 어떤 준동형인가?]
동형사상입니다. $\gamma([x]) = 3[x] = [x]$이므로 $\gamma$는 항등함수이고, (7)의 (iii)을 쓸 수 있습니다. 직접 보면 $\bar{h} : \mathbb{Z}/3\mathbb{Z} \to \mathbb{Z}/3\mathbb{Z}$는 $u + 3\mathbb{Z}$를 $2u + 3\mathbb{Z}$로 보내고, 같은 함수를 두 번 합성하면 $4u + 3\mathbb{Z} = u + 3\mathbb{Z}$이므로 전단사입니다.
:::
