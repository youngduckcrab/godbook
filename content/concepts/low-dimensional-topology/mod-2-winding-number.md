---
title: 법 2 감음수
title_en: "Winding Number Modulo 2"
aliases: ["법 2 감는 수", "감는 횟수의 짝홀", "mod 2 winding number"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "55M25"]
level: undergrad
summary: "콤팩트 다양체를 차원이 하나 높은 유클리드 공간에 매끄럽게 보낸 사상이 점 z 를 피할 때, z 에서 본 방향이 주는 구면으로의 사상의 법 2 차수를 법 2 감음수라 한다. 사상이 콤팩트 다양체의 경계에서 온 것이면 법 2 감음수는 안쪽에서 z 로 가는 점의 개수의 짝홀이다."
requires: [smooth-manifold-in-rn, manifold-with-boundary, preimage-in-a-manifold-with-boundary, smooth-homotopy, mod-2-degree, unit-sphere-in-rn, locally-constant-function, smooth-map-on-a-subset, mod-2-degree-and-boundary, counting-preimages-of-regular-values, boundary-points-of-a-one-manifold, regular-value-of-a-smooth-map, smooth-manifold-examples, sphere-is-simply-connected, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, open-ball, closed-subset-of-compact]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.5, Lemma 2.5.3, p. 28–29; §2.7, Definition 2.7.10 뒤의 문단들, p. 37–38"
    checked: original
    note: "(3)의 증명에 쓰는 사실, 곧 콤팩트 다양체 전체로 늘어나는 사상의 경계에서의 법 2 교차수가 0 이라는 것은 출처의 이 보조정리에 해당한다. 감음수라는 말과 (1)–(4)의 진술은 이 절에 없다. p. 37–38 은 고정점마다 작은 공을 파낸 다양체의 경계 전체에서 차수가 0 이라는 것으로, 큰 구면에서의 차수가 작은 구면에서의 차수의 합이라는 것을 정수 계수로 보인다. (3)의 증명은 고정점 대신 역상의 점에서 작은 공을 파내고 법 2 로 세는 같은 방법이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이고, 경계가 있는 다양체와 $\operatorname{bdry} W$는 [[manifold-with-boundary|경계가 있는 다양체]], 경계가 있을 때의 정칙값은 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]], 매끄러운 호모토피와 $Z_X$는 [[smooth-homotopy|매끄러운 호모토피]], $\deg_2$와 $\#A$, 합동 $\equiv$는 [[mod-2-degree|법 2 차수]]의 것이다. $\mathbb{S}^{k-1}$과 $\rho : \mathbb{R}^k - \{0_{\mathbb{R}^k}\} \to \mathbb{S}^{k-1}$, $\rho(v) = \lVert v \rVert^{-1}v$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다.

**법 2 감음수.** $k \ge 2$가 정수이고 $X$가 어떤 $\mathbb{R}^N$ 안의 콤팩트 $k - 1$차원 다양체이며, $f : X \to \mathbb{R}^k$가 매끄럽고 $z \in \mathbb{R}^k - f(X)$라 하자. $x$에서의 값이 $\rho(f(x) - z)$인 사상 $X \to \mathbb{S}^{k-1}$은 매끄럽고, $k - 1 \ge 1$이므로 $\mathbb{S}^{k-1}$은 연결이다. 이 사상의 법 2 차수를 $W_2(f, z)$로 쓰고 $z$ 둘레의 $f$의 **법 2 감음수**(winding number modulo 2)라 한다. $W_2(f, z)$는 $0$이나 $1$이다.

(1), (2), (3)에서 $k \ge 2$이고 $X$, $f$, $z$는 위와 같다.

1. (점을 움직이기) $z' \in \mathbb{R}^k$이고 $0 \le t \le 1$인 모든 $t$에서 $(1 - t)z + tz' \notin f(X)$이면 $W_2(f, z) = W_2(f, z')$이다. 따라서 $z$에서의 값이 $W_2(f, z)$인 함수는 열린집합 $\mathbb{R}^k - f(X)$에서 [[locally-constant-function|국소 상수 함수]]이다.
2. (사상을 움직이기) $F : Z_X \to \mathbb{R}^k$가 $f$에서 $g : X \to \mathbb{R}^k$로의 매끄러운 호모토피이고 $z$가 $F$의 값이 아니면 $W_2(f, z) = W_2(g, z)$이다. $X'$이 다양체이고 $h : X' \to X$가 매끄러운 미분동형이면 $W_2(f \circ h, z) = W_2(f, z)$이다.
3. (안쪽에서 세기) $W$가 어떤 $\mathbb{R}^{N}$ 안의 경계가 있는 콤팩트 $k$차원 다양체이고 $F : W \to \mathbb{R}^k$가 매끄러우며, $z \in \mathbb{R}^k$가 $F$의 정칙값이고 $z \notin F(\operatorname{bdry} W)$라 하자. 그러면 $F^{-1}(z)$는 유한집합이고
   $$
   \begin{aligned}
   &W_2(F|_{\operatorname{bdry} W}, z) \\
   &\equiv \#F^{-1}(z) \pmod 2
   \end{aligned}
   $$
   이다. 특히 $z \notin F(W)$이면 $W_2(F|_{\operatorname{bdry} W}, z) = 0$이다.
4. ($k = 1$일 때의 셈) $W$가 어떤 $\mathbb{R}^N$ 안의 경계가 있는 콤팩트 $1$차원 다양체이고 $g : W \to \mathbb{R}$가 매끄러우며 모든 $x \in \operatorname{bdry} W$에서 $g(x) \ne 0$이라 하자. $x$에서의 값이 $g(x)e_1$인 사상 $W \to \mathbb{R}^1$이 $0_{\mathbb{R}^1}$을 정칙값으로 가지면, $\{x \in W : g(x) = 0\}$은 유한집합이고
   $$
   \begin{aligned}
   &\#\{x \in W : g(x) = 0\} \\
   &\equiv \#\{x \in \operatorname{bdry} W : g(x) > 0\} \\
   &\pmod 2
   \end{aligned}
   $$
   이다.
:::

:::english
**Winding number modulo 2.** Let $k \ge 2$, let $X$ be a compact $(k-1)$-dimensional manifold in some $\mathbb{R}^N$, $f : X \to \mathbb{R}^k$ smooth and $z \in \mathbb{R}^k - f(X)$. The map $X \to \mathbb{S}^{k-1}$ with value $\rho(f(x) - z)$, where $\rho(v) = \lVert v \rVert^{-1}v$, is smooth, and $\mathbb{S}^{k-1}$ is connected since $k - 1 \ge 1$. Its degree modulo 2 is denoted $W_2(f, z)$ and called the winding number modulo 2 of $f$ around $z$. It is $0$ or $1$.

In 1, 2 and 3, $k \ge 2$ and $X$, $f$, $z$ are as above.

1. If $z' \in \mathbb{R}^k$ and $(1 - t)z + tz' \notin f(X)$ for all $0 \le t \le 1$, then $W_2(f, z) = W_2(f, z')$. Hence $z \mapsto W_2(f, z)$ is locally constant on the open set $\mathbb{R}^k - f(X)$.
2. If $F : Z_X \to \mathbb{R}^k$ is a smooth homotopy from $f$ to $g : X \to \mathbb{R}^k$ and $z$ is not a value of $F$, then $W_2(f, z) = W_2(g, z)$. If $X'$ is a manifold and $h : X' \to X$ is a smooth diffeomorphism, then $W_2(f \circ h, z) = W_2(f, z)$.
3. Let $W$ be a compact $k$-dimensional manifold with boundary in some $\mathbb{R}^N$, $F : W \to \mathbb{R}^k$ smooth, $z \in \mathbb{R}^k$ a regular value of $F$ and $z \notin F(\operatorname{bdry} W)$. Then $F^{-1}(z)$ is finite and $W_2(F|_{\operatorname{bdry} W}, z) \equiv \#F^{-1}(z) \pmod 2$. In particular $W_2(F|_{\operatorname{bdry} W}, z) = 0$ if $z \notin F(W)$.
4. (The count for $k = 1$.) Let $W$ be a compact $1$-dimensional manifold with boundary in some $\mathbb{R}^N$ and $g : W \to \mathbb{R}$ smooth with $g(x) \ne 0$ for all $x \in \operatorname{bdry} W$. If the map $W \to \mathbb{R}^1$ with value $g(x)e_1$ has $0_{\mathbb{R}^1}$ as a regular value, then $\{x \in W : g(x) = 0\}$ is finite and $\#\{x \in W : g(x) = 0\} \equiv \#\{x \in \operatorname{bdry} W : g(x) > 0\} \pmod 2$.
:::

## 직관

평면에 닫힌 곡선이 그려져 있고 $z$는 곡선 위에 있지 않은 점이라 합시다. $z$에 서서 곡선을 따라가는 사람을 눈으로 좇으면, 보는 방향이 원 위의 점으로 나타납니다. 이 방향의 사상의 법 2 차수가 $W_2(f, z)$입니다. 어떤 방향으로 곧게 내다보았을 때 곡선이 홀수 번 지나가면 $1$, 짝수 번이면 $0$입니다. 다만 그 방향은 정칙값이어야 합니다. 곧 시선이 곡선에 스치지 않아야 합니다.

(3)은 이 수를 안쪽에서 읽는 법입니다. 곡선이 원판 $W$의 테두리에서 온 것이라면, 원판의 점 가운데 $z$로 가는 것이 몇 개인지 세면 됩니다. 증명의 생각은 이렇습니다. $z$로 가는 점마다 그 둘레의 작은 공을 파내면, 남은 부분에서는 $z$를 바라보는 방향이 어디서나 정해집니다. 그러므로 남은 부분의 경계 전체에서 센 법 2 차수는 $0$입니다. 그 경계는 원래의 테두리와 작은 구면들이고, 작은 구면 하나는 정확히 $1$씩을 보탭니다.

$k = 1$일 때는 $\mathbb{S}^0$이 두 점이어서 연결이 아니고 법 2 차수를 정할 수 없습니다. 그래서 $W_2$를 정의하지 않고, 같은 구실을 하는 셈을 (4)로 따로 적었습니다. 양 끝에서 부호가 다른 함수는 $0$을 홀수 번 지나고, 부호가 같으면 짝수 번 지난다는 말입니다.

복소평면의 연속 경로에 대해 정한 [[winding-number|감는 수]]는 정수이고, 여기의 법 2 감음수는 $0$이나 $1$입니다. 이 항목은 둘 사이의 관계를 다루지 않습니다.

## 증명

:::idea
(1)과 (2)는 $\rho$를 합성한 호모토피에 법 2 차수의 불변성을 쓴다. (3)은 $z$ 둘레의 작은 공의 역상을 파낸 $W'$에 "경계에서 온 사상의 법 2 차수는 $0$"을 쓴다. $W'$의 경계는 $\operatorname{bdry} W$와 작은 구면 $q$개이고, 작은 구면마다 법 2 차수가 $1$이다. (4)는 $g \ge 0$인 부분이 콤팩트 $1$차원 다양체라는 것을 쓴다.
:::

:::hint
$F^{-1}(z)$의 점 $x_i$의 근방 $U_i$에서 $F$가 $z$의 근방 $V$ 위로의 미분동형이면, $C(z, \varepsilon) \subseteq V$일 때 $\lVert F(x) - z \rVert = \varepsilon$인 $U_i$의 점들은 어떤 집합인가? 그 위에서 $\rho(F(x) - z)$는 무엇인가?
:::

:::hint
$W' = \{x \in W : \lVert F(x) - z \rVert \ge \varepsilon\}$이 경계가 있는 다양체라는 것을, 부등호가 엄격한 부분과 $U_i$들 안의 부분으로 나누어 보라.
:::

:::proof
$\mathbb{S}^{k-1}$은 $k - 1$차원 다양체이고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) $k \ge 2$이면 연결이다([[sphere-is-simply-connected|구면의 단일연결]]의 (1)). $\rho$는 매끄러우므로([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)) $\rho(f(x) - z)$는 $x$에 대해 매끄럽고 정의가 뜻을 갖는다.

**(1).** $F(te_1 \frown x) = \rho\bigl(f(x) - (1 - t)z - tz'\bigr)$으로 정한 $F : Z_X \to \mathbb{S}^{k-1}$은 매끄러운 호모토피이므로, [[mod-2-degree|법 2 차수]]의 (4)에 의해 $W_2(f, z) = W_2(f, z')$이다. $f(X)$는 콤팩트이므로 $\mathbb{R}^k$에서 닫혀 있고([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)) 여집합은 열린집합이다. $z$를 중심으로 하고 $f(X)$와 만나지 않는 열린 공의 점 $z'$에서는 $z$와 $z'$을 잇는 선분이 그 공 안에 있으므로 $W_2(f, z') = W_2(f, z)$이다.

**(2).** $te_1 \frown x$에서의 값이 $\rho(F(te_1 \frown x) - z)$인 사상은 매끄러운 호모토피이므로 법 2 차수의 (4)를 쓴다. 둘째 주장은 법 2 차수의 (7)의 (ii)이다.

**(3).** $B = \operatorname{bdry} W$로 쓴다. $B$는 콤팩트 $k - 1$차원 다양체이다([[manifold-with-boundary|경계가 있는 다양체]]의 (2)의 (i)). [[counting-preimages-of-regular-values|역상의 개수는 국소 상수이다]]의 (1)에 의해 $F^{-1}(z)$는 유한하다. 그 원소를 $x_1, \dots, x_q$라 하자($q = 0$일 수 있다). 같은 항목의 (2)에 의해 $z$를 품는 열린집합 $V \subseteq \mathbb{R}^k$와, 서로 만나지 않고 $W$에서 열려 있으며 $W - B$에 포함되는 $U_1, \dots, U_q$가 있어 $F : U_i \to V$는 매끄러운 미분동형이고 $F^{-1}(V) = U_1 \cup \cdots \cup U_q$이다. 닫힌 공 $C(z, \varepsilon)$([[open-ball|열린 공]])이 $V$에 포함되는 양수 $\varepsilon$을 잡고
$$
\begin{aligned}
g(x) &= \lVert F(x) - z \rVert^2 - \varepsilon^2, \\
W' &= \{x \in W : g(x) \ge 0\}, \\
S_i &= \{x \in U_i : g(x) = 0\}
\end{aligned}
$$
으로 둔다. $g$는 $W$에서 매끄럽다. $W'$은 $W$에서 닫혀 있으므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)). $g(x) \le 0$이면 $F(x) \in V$이므로 $x$는 어떤 $U_i$에 들고, 특히 $x \notin B$이다. (가)

*$W'$은 경계가 있는 $k$차원 다양체이다.* $A_1 = \{x \in W : g(x) > 0\}$과 $A_2 = W' \cap (U_1 \cup \cdots \cup U_q)$는 $W'$에서 열려 있고, (가)에 의해 합집합은 $W'$이다. $A_1$은 $W$에서 열려 있으므로 경계가 있는 $k$차원 다양체이고, 경계는 $A_1 \cap B$이다(경계가 있는 다양체의 (2)의 (ii)). (가)에 의해 $B \subseteq A_1$이므로 이 경계는 $B$이다. $U = U_1 \cup \cdots \cup U_q$는 $W - B$에서 열려 있으므로 $k$차원 다양체이다. $x \in U$이고 $g(x) = 0$이면 $d_xF$는 동형사상이므로 $d_xF(v) = F(x) - z$인 $v \in T_xU$가 있고
$$
\begin{aligned}
d_xg(v) &= 2\langle F(x) - z, d_xF(v) \rangle \\
&= 2\varepsilon^2 \ne 0
\end{aligned}
$$
이다. 따라서 $0$은 $g|_U$의 [[regular-value-of-a-smooth-map|정칙값]]이고, 경계가 있는 다양체의 (8)에 의해 $A_2 = \{x \in U : g(x) \ge 0\}$은 경계가 있는 $k$차원 다양체이며 경계는 $S_1 \cup \cdots \cup S_q$이다. 경계가 있는 다양체의 (2)의 (ii)에 의해 $W'$은 경계가 있는 $k$차원 다양체이고, 열린 부분집합 $A_1$, $A_2$의 경계는 $\operatorname{bdry} W'$과의 교집합이므로
$$
\operatorname{bdry} W' = B \cup S_1 \cup \cdots \cup S_q
$$
이다. $U$는 $B$와 만나지 않고 $U_i$들은 서로 만나지 않으므로 오른쪽의 집합들은 서로 만나지 않는다.

*각 조각의 법 2 차수.* $x$에서의 값이 $\rho(F(x) - z)$인 사상 $\Phi : W' \to \mathbb{S}^{k-1}$은 매끄럽다. $W'$에서는 $F(x) \ne z$이기 때문이다. [[mod-2-degree-and-boundary|경계에서 온 사상의 법 2 차수]]의 (1)에 의해 $\deg_2(\Phi|_{\operatorname{bdry} W'}) = 0$이다. $F : U_i \to V$가 위상동형사상이므로 $S_i$는 콤팩트 집합 $\{w \in \mathbb{R}^k : \lVert w - z \rVert = \varepsilon\}$과 위상동형이고 콤팩트이다. $B$와 $S_1, \dots, S_q$는 콤팩트이므로 $\operatorname{bdry} W'$에서 닫혀 있고, 유한 개이며 서로 만나지 않으므로 각각 $\operatorname{bdry} W'$에서 열려 있기도 하다. 법 2 차수의 (8)에 의해
$$
\begin{aligned}
&\deg_2(\Phi|_B) + \deg_2(\Phi|_{S_1}) + \cdots \\
&\quad + \deg_2(\Phi|_{S_q}) \equiv 0 \pmod 2
\end{aligned}
$$
이다. 첫 항은 $W_2(F|_B, z)$이다. $x \in S_i$이면 $\Phi(x) = \varepsilon^{-1}(F(x) - z)$이다. 이것은 매끄러운 미분동형 $F : U_i \to V$를 $S_i$로 제한한 것에, $w$를 $\varepsilon^{-1}(w - z)$로 보내는 미분동형을 합성한 것이므로 $S_i$에서 $\mathbb{S}^{k-1}$로의 매끄러운 미분동형이다. 법 2 차수의 (7)의 (i)에 의해 $\deg_2(\Phi|_{S_i}) = 1$이다. 따라서 $W_2(F|_B, z) + q$는 짝수이고, $2q$를 빼면 $W_2(F|_B, z) - q$도 짝수이다. $z \notin F(W)$이면 $z$는 정칙값이고 $q = 0$이다.

**(4).** $B = \operatorname{bdry} W$, $W_+ = \{x \in W : g(x) \ge 0\}$으로 쓴다. $W_+$는 $W$에서 닫혀 있으므로 콤팩트이다. $\{x \in W : g(x) > 0\}$은 $W$에서 열려 있으므로 경계가 있는 $1$차원 다양체이고, 경계는 $B_+ = \{x \in B : g(x) > 0\}$이다. $W - B$는 $1$차원 다양체이고 $0$은 $g|_{W - B}$의 정칙값이므로, 경계가 있는 다양체의 (8)에 의해 $\{x \in W - B : g(x) \ge 0\}$은 경계가 있는 $1$차원 다양체이고 경계는 $g(x) = 0$인 점의 집합이다. $B$에서 $g \ne 0$이므로 이 집합은 $A = \{x \in W : g(x) = 0\}$이다. 두 집합은 $W_+$에서 열려 있고 합집합이 $W_+$이므로 경계가 있는 다양체의 (2)의 (ii)에 의해 $W_+$는 경계가 있는 콤팩트 $1$차원 다양체이고, 경계는 서로 만나지 않는 $A$와 $B_+$의 합집합이다. [[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (2)에 의해 $\#A + \#B_+$는 유한한 짝수이고, 짝수 $2\#B_+$를 빼면 결론이 나온다.
:::

## 예시와 반례

:::example[원 안과 원 밖]
$f$가 포함사상 $\mathbb{S}^1 \to \mathbb{R}^2$이라 합시다. $W = C(0, 1)$이고 $F$가 포함사상 $C(0, 1) \to \mathbb{R}^2$이면 $\mathbb{R}^2$의 모든 점은 $F$의 정칙값입니다. (3)에 의해 $\lVert z \rVert < 1$이면 $z$로 가는 점이 하나이므로 $W_2(f, z) = 1$이고, $\lVert z \rVert > 1$이면 하나도 없으므로 $W_2(f, z) = 0$입니다.
:::

:::example[두 번 도는 원]
복소수 $w$의 제곱을 실수 좌표로 적은 $F(x) = (x_1^2 - x_2^2, 2x_1x_2)$를 $C(0, 1) \subseteq \mathbb{R}^2$에서 봅시다. $0 < \lVert z \rVert < 1$이면 $z$의 제곱근은 두 개이고 둘 다 정칙점이므로 $W_2(F|_{\mathbb{S}^1}, z) = 0$입니다. $z = 0_{\mathbb{R}^2}$으로 가는 점은 하나뿐이지만 이 점은 임계점이어서 (3)을 쓸 수 없습니다. (1)에 의해 이때도 $W_2$의 값은 $0$입니다. 정칙값이라는 가정을 빼면 개수의 짝홀이 틀릴 수 있다는 예이기도 합니다.
:::

:::example[구간에서의 셈]
$W = \{te_1 : -2 \le t \le 2\}$이고 $g(te_1) = t^3 - t$라 합시다. $0$이 되는 점은 $t = -1, 0, 1$의 세 개이고 도함수 $3t^2 - 1$은 세 점에서 $0$이 아닙니다. 양 끝의 값은 $-6$과 $6$이므로 양수인 끝은 하나입니다. $3 \equiv 1 \pmod 2$이므로 (4)에 맞습니다.
:::

:::counterexample[경계에서 $0$이 되면 셈이 어긋난다]
$W = \{te_1 : 0 \le t \le 1\}$이고 $g(te_1) = t$이면 $0$이 되는 점은 $t = 0$ 하나이고 $g > 0$인 끝도 $t = 1$ 하나라서 우연히 맞습니다. $g(te_1) = -t$이면 $0$이 되는 점은 하나인데 $g > 0$인 끝은 없습니다. (4)가 경계에서 $g \ne 0$이라고 가정하는 까닭입니다.
:::

## 확인 질문

:::check[(3)의 증명에서 $z$가 정칙값이라는 것은 어디에 쓰이는가?]
$z$로 가는 점마다 $F$가 미분동형인 근방 $U_i$를 잡는 데 쓰입니다. 그래야 파낸 자리의 경계 $S_i$가 $F$를 통해 작은 구면과 미분동형이 되고, 그 위에서 법 2 차수가 $1$이 됩니다.
:::

:::check[$X = \emptyset$이면 $W_2(f, z)$는 무엇인가?]
모든 $z$에서 $0$입니다. 공집합에서 온 사상은 전사가 아니기 때문입니다. $W$의 경계가 공집합일 때 (3)은 모든 정칙값의 역상의 개수가 짝수라고 말합니다.
:::
