---
title: 콤팩트 부분집합의 쌍대성
title_en: Duality for Compact Subsets
aliases: [콤팩트 부분집합의 쌍대성, 쌍대성 준동형, 쌍대성의 마이어–비토리스 사다리, duality for compact subsets, Poincaré–Alexander–Lefschetz duality, Mayer–Vietoris ladder]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M05", "57P10"]
level: grad
summary: 방향을 준 위상다양체의 콤팩트 집합에서, 체흐 코호몰로지류를 그 집합을 따르는 기본류에 캡곱하는 준동형이 모든 차수에서 동형사상임을 증명한다. 두 마이어–비토리스 완전열을 잇는 사다리가 부호까지 어떻게 맞바뀌는지 사슬에서 계산하고, 볼록집합에서 시작해 유한 합집합, 유클리드 공간의 콤팩트 집합, 일반의 콤팩트 집합으로 넓힌다. 두 원소의 체 계수에서는 방향의 가정이 필요 없다.
requires: [module, topological-manifold, compact-space, orientation-of-a-topological-manifold, homology-near-compact-sets, cech-cohomology-of-a-compact-subset, cap-product, singular-mayer-vietoris-sequence, compact-subset-of-hausdorff-is-closed, exact-sequences-in-singular-cohomology, excision-theorem, small-singular-chains, five-lemma, convex-set]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "33 Čech cohomology as a cohomology theory, and the fully relative cap product, pp. 97–101, Theorem 33.5, p. 101; 32, Theorem 32.2, p. 94; 37 Covering spaces and Poincaré duality, Theorem 37.5, p. 111"
    checked: original
    note: "(3)은 출처의 Theorem 37.5 에서 작은 쪽의 집합이 공집합인 경우이다. 출처의 Theorem 33.5 는 사다리가 가환이라고 적는다. 이 항목의 캡곱과 연결 준동형의 약속에서는 셋째 네모가 부호 (−1)^{n−p} 을 두고 맞바뀐다. 출처는 상대 캡곱의 긴 완전열에서 사다리를 얻고, 이 항목은 사슬 하나를 세 조각으로 나누어 직접 계산한다. 출처는 가산 기저와 좋은 덮개를 가정하지만 여기서는 쓰지 않는다. 일반의 콤팩트 집합으로 가는 단계는 콤팩트 집합 둘레의 호몰로지의 격자 근사로 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$과 $p$는 정수이다. $M$은 $n$차원 [[topological-manifold|위상다양체]]이고 $\mu$는 $M$의 $R$-방향이며 $K$, $L$, $A$, $B$는 $M$의 [[compact-space|콤팩트 집합]]이다. $R$-방향과 $K$를 따르는 기본류 $\mu_K \in H_n(M, M - K; R)$, 열린집합으로의 제한 $\mu|_V$는 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 것이고, 호몰로지류의 제한 $\xi|_L$은 [[homology-near-compact-sets|콤팩트 집합 둘레의 호몰로지]]의 것이다. $\check{H}^p(K; R)$와 그 원소 $[U, a]$, 제한 $u|_L$, 준동형 $\delta^p$는 $X = M$에서의 [[cech-cohomology-of-a-compact-subset|콤팩트 부분집합의 체흐 코호몰로지]]의 것이다. $K$가 닫힌집합이고 $U$가 $K$를 품는 열린집합일 때 $a \in H^p(U; R)$와 $\xi \in H_n(M, M - K; R)$의 곱 $a \frown \xi$는 [[cap-product|캡곱]]의 (8)의 것이다.

**쌍대성 준동형.** $K$를 품는 $M$의 열린집합 $U$와 $a \in H^p(U; R)$에 대하여
$$
\begin{aligned}
&D_K : \check{H}^p(K; R) \\
&\qquad \to H_{n-p}(M, M - K; R), \\
&D_K[U, a] = a \frown \mu_K
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (잘 정해진다) $D_K$는 잘 정해진 $R$-준동형이다.
   - (i) $U$가 $K$를 품는 열린집합, $f$가 $U$의 $p$-코사이클이고, $\partial c \in C_{n-1}(U - K; R)$인 $c \in C_n(U; R)$가 $\mu_K$를 나타내면 $D_K[U, [f]] = [f \frown c]$이다.
   - (ii) $L \subseteq K$이면 $u \in \check{H}^p(K; R)$에서 $D_K(u)|_L = D_L(u|_L)$이다.
   - (iii) $V$가 $K$를 품는 $M$의 열린집합이고 $D^V_K$가 $V$와 그 $R$-방향 $\mu|_V$로 만든 것이면, $\check{H}^p(K; R)$를 $V$에서 만든 것과 같은 것으로 볼 때 $D_K$는 $D^V_K$와 포함함수가 유도하는 동형사상 $H_{n-p}(V, V - K; R) \to H_{n-p}(M, M - K; R)$의 합성이다.
   - (iv) $M$이 콤팩트이고 $K = M$이면 $a \in H^p(M; R)$에서 $D_M[M, a] = a \frown [M]$이다.
2. (사다리) 체흐 코호몰로지의 마이어–비토리스 완전열과, 열린집합 $M - A$, $M - B$에 대한 [[singular-mayer-vietoris-sequence|호몰로지의 상대 마이어–비토리스 완전열]] 사이에서 다음이 성립한다.
   - (i) $u \in \check{H}^p(A \cup B; R)$이면 $H_{n-p}(M, M - (A \cup B); R)$의 원소 $D_{A \cup B}(u)$의 상은 $(D_A(u|_A), -D_B(u|_B))$이다.
   - (ii) $u \in \check{H}^p(A; R)$, $v \in \check{H}^p(B; R)$이면 $(D_A(u), -D_B(v))$의 상은 $D_{A \cap B}(u|_{A \cap B} - v|_{A \cap B})$이다.
   - (iii) $w \in \check{H}^p(A \cap B; R)$이면 $H_{n-p-1}(M, M - (A \cup B); R)$에서
     $$
     \begin{aligned}
     &\delta_{n-p}\bigl(D_{A \cap B}(w)\bigr) \\
     &\quad = (-1)^{n-p}\,D_{A \cup B}(\delta^pw)
     \end{aligned}
     $$
     이다.
3. (쌍대성) $D_K$는 모든 $p$에서 동형사상
   $$
   \begin{aligned}
   &\check{H}^p(K; R) \\
   &\cong H_{n-p}(M, M - K; R)
   \end{aligned}
   $$
   이다. 특히 $p > n$이면 $\check{H}^p(K; R)$는 영가군이다.
4. ($\mathbb{Z}_2$ 계수) $R = \mathbb{Z}_2$이면 모든 위상다양체 $M$에 $\mathbb{Z}_2$-방향이 정확히 하나 있으므로, (1)–(3)은 방향에 관한 가정 없이 모든 $M$과 $K$에서 성립한다.
:::

:::english
Let $R$ be a commutative ring with identity, and let $n \ge 1$ and $p$ be integers. Let $M$ be an $n$-dimensional topological manifold with an $R$-orientation $\mu$, and let $K$, $L$, $A$, $B$ be compact subsets of $M$. The fundamental class $\mu_K \in H_n(M, M - K; R)$ along $K$ and the restriction $\mu|_V$ to an open set are as in the theory of orientations, and $\xi|_L$ is the restriction of a homology class. The module $\check{H}^p(K; R)$, its elements $[U, a]$, the restriction $u|_L$ and the homomorphism $\delta^p$ are those of Čech cohomology in $X = M$. For a closed set $K$ and an open set $U$ containing $K$, the product $a \frown \xi$ of $a \in H^p(U; R)$ and $\xi \in H_n(M, M - K; R)$ is the cap product near a closed set.

**The duality homomorphism.** For an open set $U$ of $M$ containing $K$ and $a \in H^p(U; R)$ put
$$
\begin{aligned}
&D_K : \check{H}^p(K; R) \\
&\qquad \to H_{n-p}(M, M - K; R), \\
&D_K[U, a] = a \frown \mu_K.
\end{aligned}
$$

The following hold.

1. (Well defined) $D_K$ is a well-defined $R$-homomorphism.
   - (i) If $U$ is an open set containing $K$, $f$ is a $p$-cocycle of $U$, and $c \in C_n(U; R)$ with $\partial c \in C_{n-1}(U - K; R)$ represents $\mu_K$, then $D_K[U, [f]] = [f \frown c]$.
   - (ii) If $L \subseteq K$, then $D_K(u)|_L = D_L(u|_L)$ for $u \in \check{H}^p(K; R)$.
   - (iii) Let $V$ be an open subset of $M$ containing $K$ and let $D^V_K$ be formed from $V$ with its $R$-orientation $\mu|_V$. If $\check{H}^p(K; R)$ is identified with the module formed in $V$, then $D_K$ is the composite of $D^V_K$ and the isomorphism $H_{n-p}(V, V - K; R) \to H_{n-p}(M, M - K; R)$ induced by inclusion.
   - (iv) If $M$ is compact and $K = M$, then $D_M[M, a] = a \frown [M]$ for $a \in H^p(M; R)$.
2. (Ladder) The following hold between the Mayer–Vietoris sequence in Čech cohomology and the relative Mayer–Vietoris sequence in homology for the open sets $M - A$ and $M - B$.
   - (i) If $u \in \check{H}^p(A \cup B; R)$, the image of $D_{A \cup B}(u) \in H_{n-p}(M, M - (A \cup B); R)$ is $(D_A(u|_A), -D_B(u|_B))$.
   - (ii) If $u \in \check{H}^p(A; R)$ and $v \in \check{H}^p(B; R)$, the image of $(D_A(u), -D_B(v))$ is $D_{A \cap B}(u|_{A \cap B} - v|_{A \cap B})$.
   - (iii) If $w \in \check{H}^p(A \cap B; R)$, then in $H_{n-p-1}(M, M - (A \cup B); R)$
     $$
     \begin{aligned}
     &\delta_{n-p}\bigl(D_{A \cap B}(w)\bigr) \\
     &\quad = (-1)^{n-p}\,D_{A \cup B}(\delta^pw).
     \end{aligned}
     $$
3. (Duality) $D_K$ is an isomorphism
   $$
   \begin{aligned}
   &\check{H}^p(K; R) \\
   &\cong H_{n-p}(M, M - K; R)
   \end{aligned}
   $$
   for every $p$. In particular, $\check{H}^p(K; R)$ is zero for $p > n$.
4. (Coefficients $\mathbb{Z}_2$) If $R = \mathbb{Z}_2$, every topological manifold $M$ has exactly one $\mathbb{Z}_2$-orientation, so (1)–(3) hold for all $M$ and $K$ without any assumption on orientability.
:::

## 직관

$n$차원 공간에서 $p$차의 것과 $(n - p)$차의 것이 짝을 이룹니다. 콤팩트 집합 $K$의 근방에서 $p$차의 측정 $a$가 주어지면, 기본류 $\mu_K$의 $n$차원 단체마다 뒤쪽 $p$차원을 $a$로 재고 앞쪽 $n - p$차원을 남깁니다. 이 일이 캡곱이고, 남은 사슬은 $K$ 둘레의 $(n - p)$차 호몰로지류입니다. 정리는 이렇게 하면 잃는 것도 모자라는 것도 없다고 말합니다.

가장 작은 경우가 모든 것의 씨앗입니다. $K$가 볼록집합이면 왼쪽에는 $0$차의 상수만 있고 오른쪽에는 $n$차의 기본류의 배수만 있으며, $1 \frown \mu_K = \mu_K$가 둘을 맞춥니다. 나머지는 이 사실을 이어 붙이는 일입니다.

이어 붙일 때는 두 완전열 사이의 네모꼴이 맞바뀌어야 합니다. 셋째 네모꼴은 정확히 맞바뀌지 않고 부호 $(-1)^{n-p}$가 남습니다. 이 부호는 캡곱의 경계 공식에 있는 부호입니다. 류에 따라 달라지지 않고 차수로만 정해지므로 세로 준동형 몇 개의 부호를 바꾸면 없어지고, 동형인지를 묻는 데에는 아무 영향이 없습니다. 둘째 세로에 놓인 $-D_B$의 부호는 두 완전열에서 직합으로 가는 준동형의 부호 약속이 다르기 때문에 생깁니다.

왼쪽에 $K$의 특이 코호몰로지를 놓을 수 없는 까닭은 오른쪽이 $K$의 둘레를 보기 때문입니다. $H_*(M, M - K)$의 류는 $K$보다 조금 큰 집합에서 오고, 체흐 코호몰로지의 류도 그렇습니다. 그래서 바깥에서 줄여 가는 단계에서 두 쪽이 나란히 움직입니다.

하우스도르프라는 가정은 콤팩트 집합을 닫힌집합으로 쓰는 곳과 체흐 코호몰로지의 근방을 맞추는 곳에, 국소 유클리드라는 가정은 차트로 옮기는 단계에 쓰입니다. 가산 기저는 쓰이지 않습니다.

## 증명

:::idea
사다리의 셋째 네모꼴은 $\mu_{A \cup B}$를 나타내는 사슬을 $A \cap B$의 근방에 든 것, $B$에 닿지 않는 것, $A$에 닿지 않는 것의 합으로 적고 경계 공식을 한 번 써서 얻는다. 쌍대성은 볼록집합에서 확인하고 다섯 보조정리로 합집합에 옮긴 다음, 격자 근사로 $\mathbb{R}^n$의 아무 콤팩트 집합에 이르고 차트로 나눈다.
:::

:::hint
$x = x_0 + x_1 + x_2$로 쪼갠 뒤 $\partial(f \frown x_0)$을 $M - A$의 사슬과 $M - B$의 사슬의 합으로 써 보십시오. $f$를 $A$의 근방까지 넓힌 코사슬 $g$가 있으면 $g \frown \partial x_1$을 더하고 빼서 그렇게 할 수 있습니다.
:::

:::hint
$\mathbb{R}^n$의 콤팩트 집합 $K$에서 $D_K(u) = 0$이면 $u$를 격자 근사 $K_j$까지 넓힌 $u'$을 보십시오. $D_{K_j}(u')$은 $0$이 아닐 수 있지만 $K$에서는 $0$입니다. 이것이 $K$의 어떤 근방에서 이미 $0$이라는 사실을 쓰십시오.
:::

:::proof
계수 $R$를 적지 않는다. $M$의 콤팩트 집합은 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)).

**(1).** $[U, a] = [V, b]$이면 $K \subseteq W \subseteq U \cap V$이고 $a|_W = b|_W$인 열린집합 $W$가 있고, 캡곱의 (8)의 (ii)에 의해 $a \frown \mu_K = a|_W \frown \mu_K = b|_W \frown \mu_K = b \frown \mu_K$이다. 캡곱이 쌍선형이므로 $D_K$는 준동형이다. (i)은 캡곱의 (8)의 식이다.

(ii) 캡곱의 (8)의 (iii)에 의해 $(a \frown \mu_K)|_L = a \frown (\mu_K|_L)$이고, 방향과 기본류의 (2)의 (i)에 의해 $\mu_K|_L = \mu_L$이다.

(iii) $K \subseteq U \subseteq V$라 해도 된다. $c \in C_n(U)$가 $\partial c \in C_{n-1}(U - K)$이고 $(\mu|_V)_K$를 나타내면, 방향과 기본류의 (2)의 (ii)에 의해 $\mu_K$도 나타낸다. 두 쪽은 모두 (i)에 의해 $f \frown c$의 류이다.

(iv) $K = U = M$인 경우이고 $\mu_M = [M]$이다.

**(2).** (i)과 (ii). 호몰로지의 완전열의 두 준동형은 $\xi$를 $(\xi|_A, -\xi|_B)$로, $(\xi, \eta)$를 $\xi|_{A \cap B} + \eta|_{A \cap B}$로 보낸다. (1)의 (ii)를 쓰면 된다.

(iii) $p < 0$이면 $w = 0$이고 $p \ge n$이면 $H_{n-p-1}(M, M - (A \cup B)) = 0$이므로 $0 \le p \le n - 1$이라 하자.

*자료.* 체흐 코호몰로지의 (6)에 의해 $w = [U \cap V, [f]]$인 열린집합 $U \supseteq A$, $V \supseteq B$와 코사이클 $f \in Z^p(U \cap V)$가 있다. $Y = U \cup V$라 하자. $U \cap V$의 단체에서는 $f$와 같고 $U$의 다른 단체에서는 $0$인 $g \in C^p(U)$를 둔다. [[exact-sequences-in-singular-cohomology|코호몰로지의 완전열과 절제]]의 (5)에 의해
$$
\begin{aligned}
&\psi : C_{p+1}(U) + C_{p+1}(V) \to R, \\
&\psi(c + c') = (d^pg)(c) \\
&\quad (c \in C_{p+1}(U),\ c' \in C_{p+1}(V))
\end{aligned}
$$
는 뜻이 있고 $\delta^p[f] \in H^{p+1}(Y)$는 $\psi \circ \rho$의 류이다. $\rho$는 덮개 $\{U, V\}$의 것이고, $U$나 $V$에 드는 단체에서 $\psi \circ \rho$의 값은 $\psi$의 값과 같다(같은 항목의 (2)). $h = \psi \circ \rho$로 쓰자.

*기본류를 셋으로 나누기.* $Y$의 열린집합 $U \cap V$, $U - B$, $V - A$는 $Y$를 덮는다. $A \cap B$의 점은 첫째에, $A - B$의 점은 둘째에, $B - A$의 점은 셋째에 들고, $A \cup B$ 밖의 점은 $U - B$나 $V - A$에 들기 때문이다. [[excision-theorem|절제 정리]]의 (4)에 의해 $\mu_{A \cup B}$에 대응하는 $H_n(Y, Y - (A \cup B))$의 류가 있고, [[small-singular-chains|작은 특이 사슬 정리]]의 (4)에 의해 이 류는 이 덮개에 작은 상대 순환 $x$로 나타낼 수 있다. $x$의 단체를 나누어
$$
\begin{gathered}
x = x_0 + x_1 + x_2, \\
x_0 \in C_n(U \cap V), \\
x_1 \in C_n(U - B), \\
x_2 \in C_n(V - A), \\
\partial x \in C_{n-1}(Y - (A \cup B))
\end{gathered}
$$
로 쓰자.

*$x_0$은 $\mu_{A \cap B}$를 나타낸다.* $x - x_0 = x_1 + x_2$는 $Y - (A \cap B)$의 사슬이고 $\partial x$도 그렇다. 따라서 $\partial x_0 \in C_{n-1}\bigl((U \cap V) - (A \cap B)\bigr)$이고, $H_n(Y, Y - (A \cap B))$에서 $[x_0] = [x]$이다. $[x]$의 $M$에서의 상은 $\mu_{A \cup B}|_{A \cap B} = \mu_{A \cap B}$이다. 그러므로 (1)의 (i)에 의해
$$
D_{A \cap B}(w) = [f \frown x_0]
$$
이다.

*오른쪽.* (1)의 (i)에 의해 $D_{A \cup B}(\delta^pw) = [h \frown x]$이다. $h \frown x$는 $x$의 단체의 뒤 $(p + 1)$-면에서의 $h$의 값을 계수로 쓰고, $x$의 단체와 그 면은 모두 $U$나 $V$에 드므로 그 값은 $\psi$의 값이다. $x_0$의 단체의 면은 $U \cap V$에 들고 거기서 $d^pg$는 $d^pf = 0$과 같으므로 $h \frown x_0 = 0$이다. $x_2$의 단체의 면은 $V$에 들므로 $h \frown x_2 = 0$이다. $x_1$의 단체의 면은 $U$에 들므로 $h \frown x_1 = (d^pg) \frown x_1$이다. 따라서
$$
D_{A \cup B}(\delta^pw) = [(d^pg) \frown x_1]
$$
이다.

*왼쪽.* $x_0$은 $U \cap V$의 사슬이므로 $f \frown x_0 = g \frown x_0$이다. $d^pf = 0$이므로 캡곱의 (1)에 의해
$$
\begin{aligned}
&\partial(f \frown x_0) = f \frown \partial x_0 \\
&\quad = g \frown \partial x_0 = u + v, \\
&u = g \frown (\partial x_0 + \partial x_1), \\
&v = -g \frown \partial x_1
\end{aligned}
$$
이다. 캡곱은 단체의 앞 면만 남기므로 부분공간의 사슬을 그 부분공간의 사슬로 보낸다. $\partial x_0 + \partial x_1 = \partial x - \partial x_2$는 $U$의 사슬이면서 $Y - A$의 사슬이므로 $u \in C_{n-p-1}(M - A)$이다. $\partial x_1$은 $U - B$의 사슬이므로 $v \in C_{n-p-1}(M - B)$이다. 상대 마이어–비토리스 완전열의 (3)에서 $c = f \frown x_0$으로 두면
$$
\delta_{n-p}\bigl(D_{A \cap B}(w)\bigr) = [v]
$$
이다.

*견주기.* $g$와 $x_1$에 캡곱의 (1)을 쓰면
$$
\begin{aligned}
&\partial(g \frown x_1) = g \frown \partial x_1 \\
&\quad + (-1)^{n-p}\,(d^pg) \frown x_1
\end{aligned}
$$
이므로
$$
\begin{aligned}
v = {}&(-1)^{n-p}\,(d^pg) \frown x_1 \\
&- \partial(g \frown x_1)
\end{aligned}
$$
이다. $H_{n-p-1}(M, M - (A \cup B))$에서 마지막 항은 경계이므로 사라지고, (iii)의 식을 얻는다.

**(3).** 모든 정수 $p$에서 $D_K$가 동형사상이라는 말을 $P(M, K)$라 하자. $K = \emptyset$이면 두 쪽이 모두 영가군이므로 맞다.

*(가) 합집합.* $P(M, A)$, $P(M, B)$, $P(M, A \cap B)$가 맞으면 $P(M, A \cup B)$도 맞다. 체흐 코호몰로지의 완전열에서 $\check{H}^p(A \cup B)$가 가운데에 오는 다섯 항
$$
\begin{gathered}
\check{H}^{p-1}(A) \oplus \check{H}^{p-1}(B) \\
\to \check{H}^{p-1}(A \cap B) \\
\xrightarrow{\ \delta^{p-1}\ } \check{H}^p(A \cup B) \\
\to \check{H}^p(A) \oplus \check{H}^p(B) \to \check{H}^p(A \cap B)
\end{gathered}
$$
과 이에 대응하는 호몰로지의 다섯 항을 놓는다. 세로는 차례로 $\epsilon(D_A \oplus (-D_B))$, $\epsilon D_{A \cap B}$, $D_{A \cup B}$, $D_A \oplus (-D_B)$, $D_{A \cap B}$로 하고 $\epsilon = (-1)^{n-p+1}$로 둔다. (2)의 (iii)에서 $p$를 $p - 1$로 바꾼 식의 부호가 $(-1)^{n-p+1}$이고 이것은 $p$에만 달려 있으므로, 둘째와 셋째 세로 사이의 네모꼴이 맞바뀐다. 나머지는 (2)의 (i)과 (ii)이다. 가정에 의해 가운데를 뺀 네 세로가 동형사상이므로 [[five-lemma|다섯 보조정리]]의 (3)에 의해 $D_{A \cup B}$도 동형사상이다.

*(나) $\mathbb{R}^n$의 볼록집합.* $M = \mathbb{R}^n$이고 $K$가 공집합이 아닌 콤팩트 볼록집합이라 하자. $x \in K$이면 콤팩트 집합 둘레의 호몰로지의 (1)과 위상다양체의 (2)에 의해 제한 $H_q(\mathbb{R}^n, \mathbb{R}^n - K) \to H_q(\mathbb{R}^n, \mathbb{R}^n - \{x\})$는 동형사상이고 이 가군은 $q \ne n$이면 영가군이다. 체흐 코호몰로지의 (4)에 의해 $p \ne 0$이면 $\check{H}^p(K) = 0$이므로 두 쪽이 모두 영가군이다. $p = 0$이면 $\check{H}^0(K)$의 원소는 정확히 한 $r \in R$로 $[\mathbb{R}^n, r1]$이고, 캡곱의 (3)에 의해 $D_K[\mathbb{R}^n, r1] = r\mu_K$이다. $\mu_K|_x = \mu_x$는 국소 생성원이므로 $r$을 $r\mu_K$로 보내는 $R \to H_n(\mathbb{R}^n, \mathbb{R}^n - K)$는 동형사상이다.

*(다) 볼록집합의 유한 합집합.* $K$가 $\mathbb{R}^n$의 콤팩트 볼록집합 $m$개의 합집합이면 $P(\mathbb{R}^n, K)$가 맞음을 $m$에 대한 귀납으로 보인다. $m = 0$이면 공집합이고 $m = 1$이면 (나)이다(볼록집합이 공집합이어도 된다). $m \ge 2$이면 처음 $m - 1$개의 합집합을 $A$, 마지막 것을 $B$라 하자. $A \cap B$는 콤팩트 볼록집합 $m - 1$개의 합집합이므로([[convex-set|볼록집합]]의 (2)) 귀납 가정과 (가)를 쓸 수 있다.

*(라) $\mathbb{R}^n$의 콤팩트 집합.* $K$가 $\mathbb{R}^n$의 콤팩트 집합이고 $K_j$가 그 격자 근사라 하자. 콤팩트 집합 둘레의 호몰로지의 (2)와 (다)에 의해 모든 $P(\mathbb{R}^n, K_j)$가 맞고, $K_j$들은 체흐 코호몰로지의 (3)의 가정을 만족한다.

전사. $\xi \in H_{n-p}(\mathbb{R}^n, \mathbb{R}^n - K)$라 하자. 콤팩트 집합 둘레의 호몰로지의 (3)의 (i)과 (2)에 의해 $\xi = \xi'|_K$인 $j$와 $\xi' \in H_{n-p}(\mathbb{R}^n, \mathbb{R}^n - K_j)$가 있다. $\xi' = D_{K_j}(u')$인 $u'$이 있고, (1)의 (ii)에 의해 $D_K(u'|_K) = \xi'|_K = \xi$이다.

단사. $u \in \check{H}^p(K)$이고 $D_K(u) = 0$이라 하자. 체흐 코호몰로지의 (3)의 (i)에 의해 $u = u'|_K$인 $j$와 $u' \in \check{H}^p(K_j)$가 있다. $\xi' = D_{K_j}(u')$은 $\xi'|_K = D_K(u) = 0$을 만족하므로, 콤팩트 집합 둘레의 호몰로지의 (3)의 (ii)에 의해 $K$를 품는 열린집합 $W$가 있어 $K \subseteq L' \subseteq K_j \cap W$인 모든 $L'$에서 $\xi'|_{L'} = 0$이다. $K_i \subseteq W$이고 $i \ge j$인 $i$를 잡으면 $D_{K_i}(u'|_{K_i}) = \xi'|_{K_i} = 0$이다. $D_{K_i}$는 단사이므로 $u'|_{K_i} = 0$이고 $u = u'|_K = 0$이다.

*(마) 차트에 드는 콤팩트 집합.* $(U, \varphi)$가 $M$의 차트이고 $K \subseteq U$라 하자. (1)의 (iii)에 의해 $D^U_K$가 동형사상이면 된다. $\varphi$로 $U$의 $R$-방향 $\mu|_U$를 $\mathbb{R}^n$으로 옮긴 것을 $\mu'$이라 하면, 캡곱의 (4)의 사슬의 등식에 의해
$$
\varphi_*\bigl(D^U_K(\varphi^*u)\bigr) = D_{\varphi(K)}(u)
$$
가 $u \in \check{H}^p(\varphi(K))$에서 성립한다. 오른쪽은 $\mathbb{R}^n$과 $\mu'$으로 만든 것이다. $\varphi^*$와 $\varphi_*$는 동형사상이고 $\varphi(K)$는 콤팩트이므로 (라)에서 결론이 나온다.

*(바) 일반의 경우.* 위상다양체의 (4)의 (i)에 의해 $K = K'_1 \cup \cdots \cup K'_r$이고 각 $K'_i$는 어떤 차트에 드는 콤팩트 집합이다. $r$에 대한 귀납으로 $P(M, K)$를 보인다. $r = 0$이면 공집합이다. $r \ge 1$이면 $A = K'_1 \cup \cdots \cup K'_{r-1}$, $B = K'_r$로 두자. $P(M, A)$는 귀납 가정이고, $B$와 $A \cap B$는 한 차트에 드는 콤팩트 집합이므로 (마)에 의해 $P(M, B)$와 $P(M, A \cap B)$가 맞다. (가)를 쓴다.

$p > n$이면 $H_{n-p}(M, M - K) = 0$이므로 $\check{H}^p(K) = 0$이다.

**(4).** 방향과 기본류의 (4)이다.
:::

## 예시와 반례

:::example[직선의 점들]
$M = \mathbb{R}$이고 $K = \{0\} \cup \{1/k : k \ge 1\}$이라 합시다. (3)에 의해 $H_1(\mathbb{R}, \mathbb{R} - K; \mathbb{Z}) \cong \check{H}^0(K; \mathbb{Z})$입니다. 왼쪽은 $\mathbb{R}$이 축약가능하므로 $\tilde{H}_0(\mathbb{R} - K; \mathbb{Z})$와 동형이고, $\mathbb{R} - K$의 경로 성분은 음수 전체, $1$보다 큰 수 전체, 이웃한 두 점 $1/(k + 1)$과 $1/k$ 사이의 구간들입니다. 오른쪽은 $0$의 어떤 근방에서 상수인 함수 $K \to \mathbb{Z}$의 가군입니다.

음수 쪽의 점 $s$에서 $1$보다 큰 점 $t$로 가는 $1$-단체는 양 끝이 $K$에 들지 않으므로 상대 순환이고, $K$에서 값이 늘 $1$이거나 늘 $-1$인 함수에 대응합니다. 구간 $(1/(k+1), 1/k)$의 점에서 $t$로 가는 단체는 $1, 1/2, \dots, 1/k$에서만 $0$이 아닌 함수에 대응합니다. 유한 개의 단체로 만든 사슬이 $0$에 가까운 점들을 서로 다르게 다룰 수 없다는 것이 왼쪽에서도 보입니다.
:::

:::example[구면을 지운 공간]
$n \ge 2$이고 $K = \mathbb{S}^{n-1} \subseteq \mathbb{R}^n$이라 합시다. $0 < \varepsilon < 1$일 때 $\{y : 1 - \varepsilon < \lVert y \rVert < 1 + \varepsilon\}$은 $K$로 변형 수축되고 $K$를 품는 모든 열린집합은 이런 집합을 품으므로 $\check{H}^p(K; \mathbb{Z}) \cong H^p(K; \mathbb{Z})$입니다. $p = n - 1$에서 이 가군은 $\mathbb{Z}$와 동형이고, (3)에 의해 $H_1(\mathbb{R}^n, \mathbb{R}^n - K; \mathbb{Z})$도 $\mathbb{Z}$와 동형입니다. 이것은 $\tilde{H}_0(\mathbb{R}^n - K; \mathbb{Z})$와 동형이므로 구면은 $\mathbb{R}^n$을 두 조각으로 나눕니다.
:::

:::counterexample[방향이 없을 때]
$R = \mathbb{Z}$이면 방향의 가정을 뺄 수 없습니다. $M = K = \mathbb{R}\mathrm{P}^2$라 합시다. $K$는 $M$의 열린집합이기도 하므로 $\check{H}^0(K; \mathbb{Z}) = H^0(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}$입니다. 그러나 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 (6)과 (7)에 의해 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) = 0$입니다. $\mathbb{Z}_2$ 계수에서는 (4)에 의해 두 가군이 동형이고, 실제로 둘 다 $\mathbb{Z}_2$와 동형입니다.
:::

:::counterexample[보통의 코호몰로지로 바꾸면]
(3)에서 $\check{H}^p(K; R)$를 $H^p(K; R)$로 바꿀 수 없습니다. 첫 예의 $K$에서 $H^0(K; \mathbb{Z}_2)$는 $K$에서 $\mathbb{Z}_2$로 가는 모든 함수의 가군이므로 비가산 집합입니다. $H_1(\mathbb{R}, \mathbb{R} - K; \mathbb{Z}_2)$는 가산 개의 경로 성분이 생성하는 $H_0(\mathbb{R} - K; \mathbb{Z}_2)$의 부분가군과 동형이므로 가산 집합이고, 두 가군은 동형이 아닙니다.
:::

## 확인 질문

:::check[부호가 류에 따라 달라진다면]
(2)의 (iii)의 부호가 $w$에 따라 $1$이거나 $-1$이라면 (3)의 (가)의 증명은 어디에서 막힙니까?

---

세로 준동형에 부호를 하나 곱해 네모꼴을 맞바뀌게 만드는 곳에서 막힙니다. $w$마다 다른 부호를 곱한 것은 준동형이 아닐 수 있습니다. 실제 부호 $(-1)^{n-p}$는 차수만으로 정해지므로 한 세로에 상수를 곱하는 것으로 충분합니다.
:::

:::check[한 점]
$K = \{x\}$이면 (3)은 무엇을 말합니까?

---

$\check{H}^0(\{x\}; R) \cong R$의 원소 $r$을 $r\mu_x$로 보내는 것이 $H_n(M, M - \{x\}; R)$로 가는 동형사상이고, 다른 차수에서는 두 쪽이 모두 영가군이라는 말입니다. $\mu_x$가 국소 생성원이라는 것과 [[topological-manifold|위상다양체]]의 (2)를 합친 것입니다.
:::
