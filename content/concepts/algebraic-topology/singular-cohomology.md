---
title: 특이 코호몰로지
title_en: Singular Cohomology
aliases: [특이 코호몰로지, 코호몰로지, 코사슬, 코사이클, 코경계, 상대 코호몰로지, 쌍대 복합체, singular cohomology, cochain, cocycle, coboundary]
kind: definition
field: algebraic-topology
msc: ["55N10"]
level: grad
summary: 특이 단체마다 가군의 원소를 하나씩 정한 함수를 코사슬이라 하고, 경계 사상과 합성하는 코경계 사상으로 특이 코호몰로지를 정의한다. 반변 함자성, 호모토피 불변성, 0차가 경로 성분 위의 함수라는 것, 호몰로지류에서 값을 구하는 평가 준동형, 서로소인 조각으로 나누는 법을 증명하고, 차수마다 갈라지는 짧은 완전열의 쌍대가 완전하다는 것을 함께 보인다.
requires: [module, module-homomorphism, free-module-on-a-set, module-of-homomorphisms, chain-complex, chain-map-and-induced-map, chain-homotopy, short-exact-sequence-of-chain-complexes, singular-simplex-and-chain-complex, singular-homology, relative-singular-homology, homotopy-invariance-of-singular-homology, singular-homology-and-path-components, homotopy-equivalence, contractible-space, direct-sum-of-modules, first-isomorphism-theorem-for-modules, convex-set, connected-space, path-component, continuous-logarithm, exponential-covering-of-circle]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "26 Coproducts, cohomology, Definition 26.3–Definition 26.8, pp. 75–76; 27 Ext and UCT, p. 80"
    checked: original
    note: "출처의 코경계는 (df)(σ) = (−1)^{n+1} f(dσ) 이고 이 항목에는 부호가 없다. 핵과 상은 같으므로 코호몰로지 가군은 같다. 상대 코사슬을 부분공간으로 제한하는 준동형의 핵으로 정하는 것은 출처와 같다. 0차 코호몰로지(Lemma 26.6)와 평가(Kronecker pairing)는 절대 코호몰로지에 대하여 적혀 있다. 호모토피 불변성은 80쪽에서 사슬 호모토피의 쌍대로 설명한다. 같은 쪽은 서로소인 합의 코호몰로지가 직곱이라는 것을 조각의 수에 제한 없이 적으며, (7)은 조각이 유한 개인 경우를 다룬다."
  - ref: chen-napkin
    loc: "Singular cohomology 장, tex/homology/cohomology.tex:24–210; 같은 장 Relative cohomology groups 절, tex/homology/cohomology.tex:737–760; Application of cohomology 장의 각 형식, tex/homology/cup-product.tex:101–107"
    checked: original
    note: "출처의 코경계에는 이 항목처럼 부호가 없다. 출처는 상대 사슬 복합체에서 나가는 준동형으로 상대 코사슬을 정하고, 이 항목은 A 의 사슬에서 0 인 코사슬로 정한다. 둘이 같다는 것은 진술 앞의 정의에서 밝힌다. 0차 코사이클이 경로 성분마다 상수인 함수라는 것(92–113행)은 (4)와, 경로 성분이 무한히 많을 때 0차 호몰로지는 직합이고 0차 코호몰로지는 직곱이라는 각주(114–135행)는 반례 '성분이 무한히 많을 때의 0차'와 겹친다. 원의 각 형식이 닫혀 있지만 완전하지 않다는 예는 예 '원을 도는 횟수를 재는 코사이클'과 같은 현상을 미분형식으로 적은 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "8.4 절, Definition 8.4.1, p.176, Definition 8.4.2, p.177"
    checked: original
    note: "코사슬을 사슬에서 평가한 값이 코호몰로지류와 호몰로지류에서 잘 정해진다는 것을 계산으로 보이고, 그것이 정하는 준동형을 Kronecker map 이라 부른다. (6)의 첫 문장과 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $N$, $N'$은 $R$-가군, $p$는 정수이며 $X$, $Y$, $Z$는 위상공간이다. 준동형의 가군 $\operatorname{ModHom}_R(M, N)$과 $\varphi^*$, $\psi_*$는 [[module-of-homomorphisms|준동형의 가군]]의 것이다. 사슬 복합체와 그 호몰로지는 [[chain-complex|R-가군의 사슬 복합체]]의 것, 사슬 사상과 유도 사상은 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것, 사슬 호모토피는 [[chain-homotopy|사슬 호모토피]]의 것이다. 특이 사슬, $f_\sharp$, 부분공간의 사슬을 부분가군으로 보는 약속은 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이고, 쌍과 쌍의 사상, 쌍의 호모토피, $H_p(X, A; R)$와 상대 순환 $c$의 류 $[c]$는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이다. $\pi_0(X)$, $\kappa_X$, $\pi_0(f)$는 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 것이다.

**쌍대 복합체.** $C$가 $R$-가군의 사슬 복합체일 때
$$
\begin{aligned}
&C^p = \operatorname{ModHom}_R(C_p, N), \\
&d^p = (\partial_{p+1})^* : C^p \to C^{p+1}, \\
&d^p f = f \circ \partial_{p+1}
\end{aligned}
$$
로 둔다. $-p$차의 가군을 $C^p$로, $-p$차의 경계 사상을 $d^p$로 두면 사슬 복합체가 된다((1)). 이것을 $C$의 $N$ 계수 **쌍대 복합체**라 하고 $\operatorname{ModHom}_R(C, N)$으로 쓴다. 위첨자로 센 차수를 쓰고,
$$
\begin{aligned}
&H^p(\operatorname{ModHom}_R(C, N)) \\
&\quad = \operatorname{Ker} d^p / \operatorname{Ran} d^{p-1}
\end{aligned}
$$
로 쓴다. 곧 이것은 $-p$차의 호몰로지이다.

**코사슬.** $A \subseteq X$라 하자. $f \in \operatorname{ModHom}_R(C_p(X; R), N)$ 가운데 $C_p(A; R)$에서 $0$인 것 전체를 $C^p(X, A; N)$으로 쓰고, 그 원소를 쌍 $(X, A)$의 ($N$ 계수) **$p$-코사슬**(cochain)이라 한다. $C^p(X; N) = C^p(X, \emptyset; N)$으로 쓴다. $p \ge 0$이면 $p$-코사슬 $f$는 특이 단체에서의 값 $f(\sigma)$들로 정해지고, $\sigma(\Delta^p) \subseteq A$일 때 $0$이기만 하면 값은 마음대로 정할 수 있다. 그래서 코사슬을 $\operatorname{Sing}_p(X)$에서 $N$으로 가는 함수로도 본다. $p < 0$이면 $C^p(X, A; N)$은 영가군이다.

**코경계 사상.** $f \in C^p(X, A; N)$이면 $d^pf = f \circ \partial_{p+1}$도 $C^{p+1}(X, A; N)$의 원소이다. $p \ge 0$이고 $\sigma \in \operatorname{Sing}_{p+1}(X)$이면
$$
(d^pf)(\sigma) = \sum_{i=0}^{p+1} (-1)^i f(\sigma \circ \delta^{p+1}_i)
$$
이다. $d^p$를 **코경계 사상**이라 하고 위첨자를 늘 적는다. 이 복합체를 $C^*(X, A; N)$으로 쓴다. 사슬 복합체 $C(X; R)$의 쌍대 복합체의 부분 사슬 복합체이고, 몫으로 가는 사상 $C(X; R) \to C(X, A; R)$와의 합성은 사슬 동형사상 $\operatorname{ModHom}_R(C(X, A; R), N) \to C^*(X, A; N)$이다.

**특이 코호몰로지.**
$$
\begin{aligned}
&Z^p(X, A; N) = \operatorname{Ker} d^p, \\
&B^p(X, A; N) = \operatorname{Ran} d^{p-1}, \\
&H^p(X, A; N) \\
&\quad = Z^p(X, A; N) / B^p(X, A; N)
\end{aligned}
$$
으로 두고, 앞의 두 가군의 원소를 **코사이클**(cocycle), **코경계**(coboundary)라 한다. $H^p(X, A; N)$을 쌍 $(X, A)$의 **특이 코호몰로지 가군**(singular cohomology module)이라 하고, 코사이클 $f$의 류를 $[f]$로 쓴다. $A = \emptyset$이면 $H^p(X; N)$으로 쓴다.

**준동형.** $f : (X, A) \to (Y, B)$가 쌍의 사상이면 $f^\sharp(\varphi) = \varphi \circ f_\sharp$인 $f^\sharp : C^p(Y, B; N) \to C^p(X, A; N)$을 둔다. $\psi : N \to N'$이 $R$-준동형이면 $\psi_*(\varphi) = \psi \circ \varphi$인 $\psi_* : C^p(X, A; N) \to C^p(X, A; N')$을 둔다. 유도 사상을 각각 $f^*$와 $\psi_*$로 쓴다. 포함함수 $A \to X$가 유도하는 준동형의 값은 $a|_A$로도 쓴다.

다음이 성립한다.

1. (쌍대 복합체) $C$, $D$, $E$가 $R$-가군의 사슬 복합체라 하자.
   - (i) $\operatorname{ModHom}_R(C, N)$은 사슬 복합체이다. 사슬 사상 $f : C \to D$에 대하여 $\varphi$를 $\varphi \circ f_p$로 보내는 준동형들은 사슬 사상 $f^* : \operatorname{ModHom}_R(D, N) \to \operatorname{ModHom}_R(C, N)$이고, 항등 사슬 사상에는 항등 사슬 사상이, $g \circ f$에는 $f^* \circ g^*$가 대응한다.
   - (ii) $h$가 $f$에서 $g$로의 사슬 호모토피이면 $\varphi \in \operatorname{ModHom}_R(D_p, N)$마다
     $$
     \begin{aligned}
     &\varphi \circ g_p - \varphi \circ f_p \\
     &\quad = d^{p-1}(\varphi \circ h_{p-1}) \\
     &\qquad + (d^p\varphi) \circ h_p
     \end{aligned}
     $$
     이다. 따라서 $f^*$와 $g^*$는 코호몰로지에 같은 준동형을 유도한다. $f : C \to D$와 $e : D \to C$가 사슬 사상이고 $e \circ f$와 $f \circ e$가 항등 사슬 사상과 사슬 호모토픽이면, $f^*$가 유도하는 준동형은 모든 차수에서 동형사상이고 그 역은 $e^*$가 유도하는 것이다.
   - (iii) $0 \to C \xrightarrow{f} D \xrightarrow{g} E \to 0$이 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]이고, 모든 $p$에서 $g_p \circ s_p$가 항등함수인 $R$-준동형 $s_p : E_p \to D_p$가 주어져 있으면
     $$
     \begin{gathered}
     0 \to \operatorname{ModHom}_R(E, N) \\
     \xrightarrow{\ g^*\ } \operatorname{ModHom}_R(D, N) \\
     \xrightarrow{\ f^*\ } \operatorname{ModHom}_R(C, N) \to 0
     \end{gathered}
     $$
     은 사슬 복합체의 짧은 완전열이다. $s_p$들이 경계 사상과 맞바뀔 필요는 없다.
2. (함자성) $(i_X)^*$는 항등함수이고, $f : (X, A) \to (Y, B)$와 $g : (Y, B) \to (Z, D)$가 쌍의 사상이면 $(g \circ f)^* = f^* \circ g^*$이다. $\psi_* \circ f^* = f^* \circ \psi_*$이다.
3. (호모토피 불변성) 쌍의 사상 $f, g : (X, A) \to (Y, B)$ 사이에 쌍의 호모토피가 있으면 모든 $p$에서 $f^* = g^* : H^p(Y, B; N) \to H^p(X, A; N)$이다. $f : X \to Y$가 [[homotopy-equivalence|호모토피 동치사상]]이면 $f^* : H^p(Y; N) \to H^p(X; N)$은 모든 $p$에서 동형사상이다.
4. ($0$차) $H^0(X; N) = Z^0(X; N)$이다. 함수 $u : \pi_0(X) \to N$에 대하여 점 $x$에서의 값이 $u(\kappa_X(x))$인 $0$-코사슬은 코사이클이고, 이 대응은 $\pi_0(X)$에서 $N$으로 가는 함수 전체에서 $H^0(X; N)$으로의 동형사상이다(함수의 덧셈과 스칼라배는 값마다 한다). $f : X \to Y$가 연속이고 $v : \pi_0(Y) \to N$이면 $f^*$는 $v$에 대응하는 류를 $v \circ \pi_0(f)$에 대응하는 류로 보낸다. $A \subseteq X$이면 $H^0(X, A; N)$의 원소는 모든 $x \in A$에서 $u(\kappa_X(x)) = 0$인 $u$에 대응한다.
5. (공집합, 한 점, 축약가능한 공간) $p < 0$이면 모든 $H^p(X, A; N)$은 영가군이다. 모든 $p$에서 $H^p(\emptyset; N)$과 $H^p(X, X; N)$은 영가군이다. $X$가 한 점 공간이거나 [[contractible-space|축약가능]]하면 $H^0(X; N)$은 상수함수인 $0$-코사슬 전체이고 $N$과 동형이며, $p \ne 0$이면 $H^p(X; N)$은 영가군이다.
6. (평가) $f \in Z^p(X, A; N)$과 상대 순환 $c \in C_p(X; R)$에 대하여 $f(c)$는 류 $[f]$와 $[c]$에만 달려 있다. 이 값을 $\langle [f], [c] \rangle$로 쓴다. 코사슬 $f$와 사슬 $c$에서도 $\langle f, c \rangle = f(c)$로 쓴다. $\langle a, \xi \rangle$는 $a$와 $\xi$ 각각에 대하여 $R$-준동형이고, 다음이 성립한다.
   - (i) $a$를, $\xi$에서의 값이 $\langle a, \xi \rangle$인 준동형으로 보내는
     $$
     \begin{aligned}
     &h : H^p(X, A; N) \\
     &\ \to \operatorname{ModHom}_R( \\
     &\qquad H_p(X, A; R), N)
     \end{aligned}
     $$
     은 $R$-준동형이다. 이것을 **평가 준동형**이라 한다.
   - (ii) $f : (X, A) \to (Y, B)$가 쌍의 사상이고 $a \in H^p(Y, B; N)$, $\xi \in H_p(X, A; R)$이면 $\langle f^*a, \xi \rangle = \langle a, f_*\xi \rangle$이다. $\psi : N \to N'$이면 $\langle \psi_*a, \eta \rangle = \psi(\langle a, \eta \rangle)$이다.
   - (iii) $h : H^0(X; N) \to \operatorname{ModHom}_R(H_0(X; R), N)$은 동형사상이다.
7. (서로소인 조각) $m \ge 1$이고 $X$가 서로소인 부분집합 $X_1, \dots, X_m$의 합집합이라 하자. 모든 $X_k$가 열린집합이거나, $X_1, \dots, X_m$이 $X$의 서로 다른 경로 성분 전체라고 하자. 모든 $k$에서 $A_k \subseteq X_k$이고 $A = A_1 \cup \cdots \cup A_m$이며 $j_k : (X_k, A_k) \to (X, A)$가 포함함수이면, $k$번째 성분이 $j_k^*a$인 원소로 $a$를 보내는
   $$
   \begin{aligned}
   &H^p(X, A; N) \\
   &\quad \to \bigoplus_{k=1}^{m} H^p(X_k, A_k; N)
   \end{aligned}
   $$
   은 모든 $p$에서 동형사상이다.
:::

:::english
Let $R$ be a commutative ring with identity, $N$, $N'$ $R$-modules, $p$ an integer and $X$, $Y$, $Z$ topological spaces.

**The dual complex.** For a chain complex $C$ of $R$-modules put $C^p = \operatorname{ModHom}_R(C_p, N)$ and $d^p f = f \circ \partial_{p+1}$. With $C^p$ in degree $-p$ these form a chain complex, the **dual complex** $\operatorname{ModHom}_R(C, N)$, and $H^p(\operatorname{ModHom}_R(C, N)) = \operatorname{Ker} d^p / \operatorname{Ran} d^{p-1}$.

**Cochains.** For $A \subseteq X$ let $C^p(X, A; N)$ be the module of $f \in \operatorname{ModHom}_R(C_p(X; R), N)$ vanishing on $C_p(A; R)$; its elements are the **$p$-cochains** of $(X, A)$. For $p \ge 0$ a cochain is determined by its arbitrary values on singular simplices, subject to being $0$ on simplices in $A$. For $p < 0$ the module is zero. The **coboundary** is $d^pf = f \circ \partial_{p+1}$, without sign. The resulting complex $C^*(X, A; N)$ is isomorphic to $\operatorname{ModHom}_R(C(X, A; R), N)$.

**Singular cohomology.** With $Z^p(X, A; N) = \operatorname{Ker} d^p$ (**cocycles**) and $B^p(X, A; N) = \operatorname{Ran} d^{p-1}$ (**coboundaries**), $H^p(X, A; N) = Z^p(X, A; N)/B^p(X, A; N)$ is the **singular cohomology module** of the pair. We write $H^p(X; N)$ for $A = \emptyset$. A map of pairs $f$ induces $f^*$ by $f^\sharp(\varphi) = \varphi \circ f_\sharp$, and a homomorphism $\psi : N \to N'$ induces $\psi_*$.

The following hold.

1. (The dual complex) Let $C$, $D$, $E$ be chain complexes.
   - (i) $\operatorname{ModHom}_R(C, N)$ is a chain complex, and sending $f$ to $f^*$ is contravariantly functorial.
   - (ii) If $h$ is a chain homotopy from $f$ to $g$, then $\varphi \circ g_p - \varphi \circ f_p = d^{p-1}(\varphi \circ h_{p-1}) + (d^p\varphi) \circ h_p$. So $f^*$ and $g^*$ agree on cohomology, and mutually inverse chain homotopy equivalences induce mutually inverse isomorphisms.
   - (iii) If $0 \to C \to D \to E \to 0$ is a short exact sequence of chain complexes with given homomorphisms $s_p : E_p \to D_p$ satisfying $g_p \circ s_p = i$, then $0 \to \operatorname{ModHom}_R(E, N) \to \operatorname{ModHom}_R(D, N) \to \operatorname{ModHom}_R(C, N) \to 0$ is a short exact sequence of chain complexes. The $s_p$ need not commute with the boundaries.
2. (Functoriality) $(i_X)^*$ is the identity, $(g \circ f)^* = f^* \circ g^*$ and $\psi_* \circ f^* = f^* \circ \psi_*$.
3. (Homotopy invariance) Maps of pairs joined by a homotopy of pairs induce the same homomorphism, and homotopy equivalences induce isomorphisms $H^p(Y; N) \to H^p(X; N)$.
4. (Degree $0$) $H^0(X; N) = Z^0(X; N)$. Sending $u : \pi_0(X) \to N$ to the cochain with value $u(\kappa_X(x))$ at $x$ is an isomorphism from the module of all functions $\pi_0(X) \to N$ onto $H^0(X; N)$; $f^*$ corresponds to sending $v$ to $v \circ \pi_0(f)$. Elements of $H^0(X, A; N)$ correspond to the $u$ with $u(\kappa_X(x)) = 0$ for all $x \in A$.
5. (Empty, one-point and contractible spaces) $H^p(X, A; N) = 0$ for $p < 0$; $H^p(\emptyset; N)$ and $H^p(X, X; N)$ are zero. If $X$ is a point or contractible, $H^0(X; N) \cong N$ consists of the constant $0$-cochains and $H^p(X; N) = 0$ for $p \ne 0$.
6. (Evaluation) For a cocycle $f$ of $(X, A)$ and a relative cycle $c$, $\langle [f], [c] \rangle = f(c)$ is well defined and is $R$-linear in each variable.
   - (i) $h(a) = \langle a, - \rangle$ is a homomorphism $h : H^p(X, A; N) \to \operatorname{ModHom}_R(H_p(X, A; R), N)$, the **evaluation homomorphism**.
   - (ii) $\langle f^*a, \xi \rangle = \langle a, f_*\xi \rangle$ and $\langle \psi_*a, \eta \rangle = \psi(\langle a, \eta \rangle)$.
   - (iii) $h : H^0(X; N) \to \operatorname{ModHom}_R(H_0(X; R), N)$ is an isomorphism.
7. (Disjoint pieces) Let $m \ge 1$ and let $X$ be the union of disjoint subsets $X_1, \dots, X_m$ which are all open, or which are all the distinct path components of $X$. If $A_k \subseteq X_k$ and $A = A_1 \cup \cdots \cup A_m$, restriction gives isomorphisms $H^p(X, A; N) \to \bigoplus_{k=1}^{m} H^p(X_k, A_k; N)$ for all $p$.
:::

## 직관

사슬은 공간 안의 도형이고 코사슬은 도형을 재는 자입니다. $1$-코사슬은 경로마다 수를 하나 매깁니다. 코사이클이라는 조건 $f(\partial\tau) = 0$은 삼각형의 세 변을 따라 잰 값이 맞아떨어진다는 뜻입니다. 그래서 이어 붙인 경로의 값은 더해지고, 두 끝을 둔 채 움직인 경로의 값은 변하지 않습니다. 코경계 $d^0u$는 점마다 높이 $u$를 정하고 경로의 값을 두 끝의 높이 차로 정한 것입니다. 그러니 $H^1$은 "경로를 따라 더해지지만 높이의 차로는 쓸 수 없는 자"를 셉니다. 원을 몇 바퀴 돌았는지 재는 자가 그렇습니다.

호몰로지를 구한 다음 준동형을 취하는 것과, 준동형을 취한 다음 호몰로지를 구하는 것은 다릅니다. 둘을 잇는 것이 평가 준동형 $h$이고, $0$차에서는 동형이지만 위의 차수에서는 차이가 날 수 있습니다.

쌍대를 취하면 화살표가 모두 뒤집힙니다. 짧은 완전열은 이때 완전성을 잃을 수 있는데, 부분가군에서만 정해진 준동형을 전체로 넓힐 수 없을 때가 있기 때문입니다. 특이 사슬에서는 그런 일이 없습니다. 코사슬은 단체마다 값을 마음대로 정하는 함수이므로, $A$의 단체에서만 정해진 값을 나머지 단체에서 $0$으로 두면 넓힌 것이 됩니다. (1)의 (iii)은 이것을 모든 사슬 복합체에서 쓸 수 있게 적은 것입니다.

코경계 사상이 경계 사상과의 합성이라는 것과 차수가 하나 올라간다는 것은 [[group-cochain-complex|군의 코사슬 복합체]]와 같습니다. 거기서도 여기서도 차수에 음의 부호를 붙여 사슬 복합체로 읽습니다.

## 성질의 증명

:::proof
*정의의 확인.* $p \ge 0$일 때 $C_p(X; R) = R^{(\operatorname{Sing}_p(X))}$이므로 [[free-module-on-a-set|집합 위의 자유 가군]]의 (7)의 $\Psi$에 의해 준동형 $C_p(X; R) \to N$과 함수 $\operatorname{Sing}_p(X) \to N$이 일대일로 대응한다. $C_p(A; R)$는 상이 $A$에 드는 단체들이 생성하므로, $f$가 $C_p(A; R)$에서 $0$인 것은 그런 단체에서 $0$인 것과 같다. $\partial(C_{p+1}(A; R)) \subseteq C_p(A; R)$이므로 $f \in C^p(X, A; N)$이면 $d^pf \in C^{p+1}(X, A; N)$이다. $f$가 $C_p(A; R)$에서 $0$인 것은 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)에 의해 정확히 $f$가 몫가군 $C_p(X, A; R)$를 거칠 때이고, 거치는 준동형은 하나뿐이다. 그러므로 몫으로 가는 사상과의 합성은 동형사상 $\operatorname{ModHom}_R(C_p(X, A; R), N) \to C^p(X, A; N)$이고, 몫의 경계 사상의 정의에 의해 코경계 사상과 맞바뀐다.

**(1).** (i) $d^{p+1}d^pf = f \circ \partial_{p+1} \circ \partial_{p+2} = 0$이다. $f$가 사슬 사상이면 $(\varphi \circ f_p) \circ \partial = (\varphi \circ \partial) \circ f_{p+1}$이므로 $f^*$는 사슬 사상이다. 나머지는 준동형의 가군의 (2)이다.

(ii) $g_p - f_p = \partial \circ h_p + h_{p-1} \circ \partial$의 왼쪽에 $\varphi$를 합성하면
$$
\begin{aligned}
&\varphi \circ g_p - \varphi \circ f_p \\
&= (\varphi \circ \partial) \circ h_p + (\varphi \circ h_{p-1}) \circ \partial \\
&= (d^p\varphi) \circ h_p + d^{p-1}(\varphi \circ h_{p-1})
\end{aligned}
$$
이다. 이것은 $\varphi$를 $\varphi \circ h_{p-1}$로 보내는 준동형들이 $f^*$에서 $g^*$로의 사슬 호모토피라는 말이다. 사슬 호모토피의 (1)의 (i)과 (5)를 쓴다.

(iii) $g_p$가 전사이므로 $g^*$는 단사이다. $f^* \circ g^* = (g \circ f)^* = 0$이다. $\alpha : D_p \to N$이 $\alpha \circ f_p = 0$을 만족하면, $x \in D_p$마다 $x - s_pg_p(x) \in \operatorname{Ker} g_p = \operatorname{Ran} f_p$이므로 $\alpha(x) = \alpha(s_pg_p(x))$이다. 곧 $\alpha = g^*(\alpha \circ s_p)$이다. 끝으로 $\beta : C_p \to N$이라 하자. $x \in D_p$마다 $f_p(t_p(x)) = x - s_pg_p(x)$인 $t_p(x) \in C_p$가 정확히 하나 있고, $f_p$가 단사이므로 $t_p$는 준동형이다. $g_p \circ f_p = 0$이므로 $f_p(t_p(f_p(y))) = f_p(y)$, 곧 $t_p \circ f_p$는 항등함수이다. 그러므로 $f^*(\beta \circ t_p) = \beta$이고 $f^*$는 전사이다.

**(2).** $f_\sharp(C_p(A; R)) \subseteq C_p(B; R)$이므로 $f^\sharp$의 값은 $C^p(X, A; N)$에 든다. $f^\sharp$은 (1)의 (i)의 사슬 사상을 제한한 것이다. $(g \circ f)_\sharp = g_\sharp \circ f_\sharp$에서 함자성이 나온다. $\psi_*$와 맞바뀌는 것은 합성이 결합적이기 때문이다.

**(3).** $F$가 $f$에서 $g$로의 쌍의 호모토피이면 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (1), (2)에 의해 $h = F_\sharp \circ P$는 $f_\sharp$에서 $g_\sharp$로의 사슬 호모토피이고, $P(C_p(A; R)) \subseteq C_{p+1}(A \times [0, 1]; R)$이며 $F(A \times [0, 1]) \subseteq B$이므로 $h$는 $C_p(A; R)$를 $C_{p+1}(B; R)$로 보낸다. 그러므로 $\varphi \in C^p(Y, B; N)$이면 $\varphi \circ h \in C^{p-1}(X, A; N)$이다. $\varphi$가 코사이클이면 (1)의 (ii)의 등식에서 $g^\sharp\varphi - f^\sharp\varphi = d^{p-1}(\varphi \circ h)$는 $B^p(X, A; N)$의 원소이다. $f$가 호모토피 동치사상이고 $g$가 그 호모토피 역이면 $f^* \circ g^* = (g \circ f)^*$와 $g^* \circ f^* = (f \circ g)^*$가 항등함수이다.

**(4).** $C^{-1}(X; N)$이 영가군이므로 $B^0(X; N)$은 영가군이다. $f \in C^0(X; N)$과 연속 경로 $\gamma$에 대하여 $(d^0f)(\hat\gamma) = f(\gamma(1)) - f(\gamma(0))$이고, 모든 $1$-단체는 $\hat\gamma$의 꼴이다(특이 단체와 특이 사슬 복합체의 (6)). 그러므로 $f$가 코사이클인 것은 정확히 같은 경로 성분의 두 점에서 값이 같을 때이고, 이것은 $f(x) = u(\kappa_X(x))$인 $u$가 있다는 말이다. $\kappa_X$는 전사이므로 $u$는 하나뿐이다. $(f^\sharp v')(x) = v'(f(x))$이고 $\kappa_Y(f(x)) = \pi_0(f)(\kappa_X(x))$인 것에서 자연성이 나온다. 쌍의 경우도 $B^0(X, A; N)$이 영가군이고, $H^0(X, A; N)$은 $A$의 점에서 $0$인 코사이클 전체이다.

**(5).** $p < 0$이면 코사슬이 $0$뿐이다. $C^p(X, X; N)$은 영가군이고 $C_p(\emptyset; R)$도 영가군이다. $X$가 한 점이면 $p \ge 0$마다 단체가 하나뿐이므로 $C^p(X; N)$의 원소는 값 $y \in N$ 하나이고, $d^p$는 $y$를 $\sum_{i=0}^{p+1}(-1)^iy$로 보낸다. 이것은 $p$가 짝수이면 $0$, 홀수이면 $y$이다. 따라서 $p > 0$이 짝수이면 $Z^p$와 $B^p$는 모두 $C^p(X; N)$이고, $p$가 홀수이면 $Z^p$가 영가군이다. $H^0(X; N) = C^0(X; N)$이다. $X$가 축약가능하면 한 점으로 가는 함수가 호모토피 동치사상이므로 (3)을 쓴다. 이 함수의 $f^*$는 한 점의 $0$-코사슬을 상수함수로 보낸다.

**(6).** $f \in Z^p(X, A; N)$이고 $c = \partial e + a$, $a \in C_p(A; R)$이면 $f(c) = (d^pf)(e) + f(a) = 0$이다. $f = d^{p-1}k$, $k \in C^{p-1}(X, A; N)$이고 $c$가 상대 순환이면 $\partial c \in C_{p-1}(A; R)$이므로 $f(c) = k(\partial c) = 0$이다. 상대 특이 호몰로지의 (1)에 의해 $f(c)$는 류에만 달려 있다. 준동형이라는 것과 (i)은 식에서 바로 나오고, (ii)는 $(\varphi \circ f_\sharp)(c) = \varphi(f_\sharp(c))$와 $(\psi \circ \varphi)(c) = \psi(\varphi(c))$이다.

(iii) (4)에서 $u$에 대응하는 류를 $a_u$라 하면 $\langle a_u, [x] \rangle = u(\kappa_X(x))$이다. 경로 성분과 0차 특이 호몰로지의 (1)에 의해 $[x]$를 $e_{\kappa_X(x)}$로 보내는 동형사상 $\bar\kappa_X : H_0(X; R) \to R^{(\pi_0(X))}$가 있다. 집합 위의 자유 가군의 (7)에 의해 준동형 $H_0(X; R) \to N$은 $[x]$에서의 값이 $u(\kappa_X(x))$인 함수 $u : \pi_0(X) \to N$과 일대일로 대응한다. 그러므로 $h$는 전단사이다.

**(7).** 먼저 모든 특이 단체의 상이 정확히 하나의 $X_k$에 든다는 것을 보인다. $\Delta^q$는 공집합이 아닌 볼록집합이므로 [[convex-set|볼록집합]]의 (5)에 의해 [[connected-space|연결]]이다. $X_k$들이 열린집합이면 $\sigma^{-1}(X_1), \dots, \sigma^{-1}(X_m)$은 $\Delta^q$를 덮는 서로소인 열린집합이므로 그 가운데 하나만 공집합이 아니다. $X_k$들이 경로 성분이면, $\Delta^q$의 점 $t$마다 $v_0$과 $t$를 잇는 선분의 상이 $\sigma(v_0)$에서 $\sigma(t)$로 가는 연속 경로이므로 $\sigma(\Delta^q)$는 경로 성분 하나에 든다.

그러므로 $C^q(X, A; N)$의 원소 $f$는 $C^q(X_k, A_k; N)$의 원소 $f_k = j_k^\sharp f$들의 열로 정해지고, 거꾸로 아무 열이나 이렇게 나온다($A \cap X_k = A_k$이므로 $A$의 단체에서 $0$이라는 조건도 맞는다). $\sigma$의 상이 $X_k$에 들면 그 면의 상도 그러므로 $(d^qf)_k = d^q(f_k)$이다. 따라서 $f$가 코사이클인 것은 모든 $f_k$가 코사이클인 것과 같고, $f$가 코경계인 것은 모든 $f_k$가 코경계인 것과 같다. 이 대응은 $R$-준동형이므로 동형사상을 얻는다.
:::

## 예시와 반례

:::example[원을 도는 횟수를 재는 코사이클]
$R = N = \mathbb{R}$이고 $X$가 원 $\mathbb{T}$라 합시다. 특이 $1$-단체 $\sigma : \Delta^1 \to \mathbb{T}$에는 $\sigma(t) = \exp(2\pi i\,\tilde\sigma(t))$인 연속함수 $\tilde\sigma : \Delta^1 \to \mathbb{R}$가 있고, 두 개의 차는 정수인 상수입니다. 그러므로 $w(\sigma) = \tilde\sigma(v_1) - \tilde\sigma(v_0)$은 $\tilde\sigma$를 어느 것으로 잡아도 같습니다. $2$-단체 $\tau$도 $\tilde\tau$로 들어올려지고 그 면이 $\tau$의 면의 들어올림이므로
$$
\begin{aligned}
(d^1w)(\tau) &= \bigl(\tilde\tau(v_2) - \tilde\tau(v_1)\bigr) \\
&\quad - \bigl(\tilde\tau(v_2) - \tilde\tau(v_0)\bigr) \\
&\quad + \bigl(\tilde\tau(v_1) - \tilde\tau(v_0)\bigr) \\
&= 0
\end{aligned}
$$
입니다. $w$는 코사이클입니다. 원을 한 바퀴 도는 경로 $\gamma(s) = \exp(2\pi i s)$에서 $\langle [w], [\hat\gamma] \rangle = 1$이므로 (6)에 의해 $[w] \ne 0$입니다. 들어올림이 있다는 것은 [[continuous-logarithm|연속 로그]]의 (1)과 (6)의 (i)에서, 차가 정수라는 것은 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (ii)에서 나옵니다.
:::

:::counterexample[성분이 무한히 많을 때의 0차]
$X = \mathbb{Z}$에 이산위상을 주면 $H_0(X; \mathbb{Z})$의 원소는 유한 개의 점에 정수를 매긴 것이지만, (4)에 의해 $H^0(X; \mathbb{Z})$의 원소는 모든 점에 정수를 마음대로 매긴 것입니다. 모든 점에서 값이 $1$인 함수는 뒤에는 들고 앞에는 들지 않습니다. 사슬은 유한해야 하지만 코사슬에는 그런 제한이 없습니다.
:::

:::counterexample[갈라지지 않는 완전열의 쌍대]
$0 \to \mathbb{Z} \xrightarrow{2} \mathbb{Z} \to \mathbb{Z}_2 \to 0$은 $\mathbb{Z}$-가군의 짧은 완전열입니다. 여기에 $\operatorname{ModHom}_{\mathbb{Z}}(-, \mathbb{Z})$를 취하면 오른쪽 사상은 $\alpha$를 $2\alpha$로 보내는 $\operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z}) \to \operatorname{ModHom}_{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z})$이고, $\mathbb{Z}$의 항등함수는 그 값이 아닙니다. $\mathbb{Z}_2$에서 $\mathbb{Z}$로 되돌아오는 $s$가 없어서 (1)의 (iii)을 쓸 수 없는 경우입니다.
:::

## 확인 질문

:::check[코경계인 1-코사슬과 닫힌 경로]
$f \in C^1(X; N)$이 $B^1(X; N)$의 원소이면 닫힌 경로, 곧 $\gamma(0) = \gamma(1)$인 경로에서의 값 $f(\hat\gamma)$는 무엇입니까?

---

$0$입니다. $f = d^0u$이면 $f(\hat\gamma) = u(\gamma(1)) - u(\gamma(0))$이기 때문입니다. 위의 예에서 $w$가 코경계가 아닌 것도 이렇게 볼 수 있습니다.
:::

:::check[상수 함수와 유도 준동형]
$f : X \to Y$가 상수함수이고 $p \ge 1$이면 $f^* : H^p(Y; N) \to H^p(X; N)$은 무엇입니까?

---

영 준동형입니다. $f$는 한 점 공간을 거치므로 (2)에 의해 $f^*$는 한 점 공간의 $H^p$를 거치고, (5)에 의해 그것은 영가군입니다. $X = \emptyset$이면 $H^p(X; N)$이 영가군이므로 역시 그렇습니다.
:::
