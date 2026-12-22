---
title: 여공간 방향으로는 가까운 원소가 없다
title_en: No Small Elements in the Complementary Directions
aliases: [닫힌 부분군 정리의 보조정리, 작은 방향의 보조정리, closed subgroup lemma, no small elements transverse to the Lie algebra]
kind: lemma
field: lie-groups
msc: ["22E15"]
level: undergrad
summary: 닫힌 행렬군 G 의 리 대수에 직교하는 방향으로는, 영행렬이 아니면서 충분히 작은 행렬의 지수가 G 에 들 수 없다. 닫힌 부분군 정리의 핵심 단계이고, 수열을 고르는 대신 단위구면의 콤팩트성을 쓴다.
proof: full
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, matrix-exponential, matrix-space-metric, orthogonal-complement, exponential-estimates, floor-function, complex-matrix-exponential-laws, compact-space]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 7절 The Exponential Mapping, Lemma 3.24와 증명 (p.44), Theorem 3.23의 증명 (p.44–45)"
    checked: original
    note: "(1)은 출처의 Lemma 3.24 에, (2)는 Theorem 3.23 의 증명 안의 한 단계에 해당한다. 출처 Lemma 3.24 는 G 의 원소의 열 g_n → I 의 로그 Y_n 에 대해 Y_n/‖Y_n‖ → Y 이면 Y 가 리 대수에 든다고 진술하고, 정수 m_n 을 m_n‖Y_n‖ → t 이도록 잡아 증명한다. (1)은 수열 대신 r 마다 Y 가 있다는 조건으로 진술한다. 출처는 직교 여공간의 단위구에서 수렴하는 부분수열을 잡고, 이 항목은 콤팩트성의 유한 합집합 보조정리를 쓴다."
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, 관찰 (1.3) (p.8), Proposition 1.10의 증명 (p.8–9)"
    checked: original
    note: "(1)은 출처의 관찰 (1.3), 곧 exp(C_n) ∈ G, C_n → 0, s_nC_n → D 이면 D ∈ L(G) 라는 것과 같은 논법이고, 정수 ⌊ts_n⌋ 을 쓰는 것도 같다. (2)는 Proposition 1.10 의 증명 안에 있다. 출처는 수열과 그 수렴하는 부분수열을 잡고, 이 항목은 수열 없이 콤팩트성으로 증명한다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.4절 Closed subgroups, Theorem 1.45의 증명, Claim 1.46 (p.20), Claim 1.49 (p.21)"
    checked: original
    note: "Claim 1.46 이 (1)에, Claim 1.49 가 (2)에 해당한다. 출처는 리 대수의 아무 여공간에 대해 진술하고 수열과 부분수열로 증명한다. 이 항목은 여공간을 실내적의 직교 여공간으로 정해 쓴다."
  - ref: etingof-lie-groups
    loc: "36절 Proof of the Peter–Weyl theorem의 끝, Exercise 36.13, (i), (iv) (p.187–188)"
    checked: original
    note: "(i)은 H 의 원소의 열 h_n → 1 의 로그의 실수배 c_n log h_n 이 a 로 수렴하면 exp(ta) 가 늘 H 에 든다는 것을, c 의 바닥 [c] 를 지수로 쓰는 거듭제곱을 보라는 도움말과 함께 묻는다. (1)과 같은 논법이다. (iv)는 가로지르는 방향의 로그의 점근을 보라는 것으로 (2)의 자리에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]의 것이고, $\exp$는 [[matrix-exponential|행렬 지수]]이다. $M_{n \times n}(F)$를 실벡터공간으로 보고 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (1)의 (iv)의 실내적을 준다. 그 노름은 $\lVert \cdot \rVert_F$이다. 이 내적에 관한 $\operatorname{Lie}(G)$의 [[orthogonal-complement|직교 여공간]]을 $\operatorname{Lie}(G)^\perp$로 쓴다.

1. (방향의 판정) $V \in M_{n \times n}(F)$라 하자. 모든 실수 $r > 0$에 대하여
   $$
   \begin{gathered}
   0 < \lVert Y \rVert_F < r, \quad \exp(Y) \in G, \\
   \bigl\lVert \lVert Y \rVert_F^{-1}Y - V \bigr\rVert_F < r
   \end{gathered}
   $$
   인 $Y \in M_{n \times n}(F)$가 있으면 $V \in \operatorname{Lie}(G)$이다.
2. (여공간 방향) 실수 $\varepsilon > 0$이 있어, $0 < \lVert Y \rVert_F < \varepsilon$인 모든 $Y \in \operatorname{Lie}(G)^\perp$에서 $\exp(Y) \notin G$이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$, with Lie algebra $\operatorname{Lie}(G)$. Regard $M_{n \times n}(F)$ as a real vector space with the real inner product whose norm is $\lVert \cdot \rVert_F$, and let $\operatorname{Lie}(G)^\perp$ be the orthogonal complement of $\operatorname{Lie}(G)$.

1. (Criterion for a direction) Let $V \in M_{n \times n}(F)$. If for every real $r > 0$ there is $Y \in M_{n \times n}(F)$ with
   $$
   \begin{gathered}
   0 < \lVert Y \rVert_F < r, \quad \exp(Y) \in G, \\
   \bigl\lVert \lVert Y \rVert_F^{-1}Y - V \bigr\rVert_F < r,
   \end{gathered}
   $$
   then $V \in \operatorname{Lie}(G)$.
2. (Complementary directions) There is a real $\varepsilon > 0$ such that $\exp(Y) \notin G$ for every $Y \in \operatorname{Lie}(G)^\perp$ with $0 < \lVert Y \rVert_F < \varepsilon$.
:::

## 직관

아주 촘촘한 계단을 멀리서 보면 매끈한 비탈길로 보입니다. 한 계단이 작을수록 계단을 되풀이해 오른 자리는 비탈길 위의 아무 곳에나 가까워집니다. (1)이 이 말입니다. $V$ 쪽을 거의 정확히 가리키는 아주 작은 걸음 $Y$가 있고 $\exp(Y)$가 $G$에 들면, 그 걸음을 정수 번 되풀이한 자리도 $G$에 듭니다. 걸음이 작으면 되풀이하는 횟수를 조절해 $\exp(tV)$에 원하는 만큼 다가갈 수 있고, $G$가 닫혀 있으므로 $\exp(tV)$ 자신도 $G$에 듭니다.

(2)는 이것을 뒤집은 것입니다. $\operatorname{Lie}(G)$와 직교하는 방향은 $O$ 말고는 $\operatorname{Lie}(G)$에 들지 않으므로, 그 방향으로는 그런 작은 걸음이 있을 수 없습니다. 방향마다 "이 크기 아래로는 없다"는 한계가 있는데, 방향이 끝없이 많으므로 그 한계들이 $0$에 가까워지지 않는지 걱정해야 합니다. 길이가 $1$인 방향 전체가 콤팩트이므로 방향을 유한 개의 묶음으로 나눌 수 있고, 유한 개의 한계 가운데 가장 작은 것은 여전히 양수입니다.

## 증명

:::idea
(1)은 $t/\lVert Y \rVert_F$를 넘지 않는 가장 큰 정수 $m$에 대해 $mY$가 $tV$에 가깝다는 것이다. (2)는 단위구면의 부분집합 가운데 "그 방향으로는 어떤 크기 아래의 $Y$도 없다"를 만족하는 것들의 집합족에 콤팩트성의 유한 합집합 보조정리를 쓴다. 방향마다 한계나 행렬을 하나씩 골라 두지 않는다.
:::

:::hint
$mY - tV$를 $\lVert Y \rVert_F^{-1}Y$의 배수와 $\lVert Y \rVert_F^{-1}Y - V$의 배수의 합으로 쓰라.
:::

:::hint
(2)에서 두 묶음 $K$, $L$이 각각 한계 $\varepsilon_1$, $\varepsilon_2$를 가지면 $K \cup L$은 어떤 한계를 갖는가?
:::

:::proof
$\mathfrak{L} = \operatorname{Lie}(G)$로 쓴다.

**(1)의 증명.** $t$가 실수라 하고 $\exp(tV) \in G$임을 보인다. $\eta > 0$이라 하자. $\exp$는 연속이므로([[exponential-estimates|행렬 지수의 어림]]의 (4)) $\delta > 0$이 있어, $\lVert Z - tV \rVert_F < \delta$인 모든 $Z$에서 $\lVert \exp(Z) - \exp(tV) \rVert_F < \eta$이다. $r = \frac{\delta}{1 + |t|}$로 두고, 이 $r$에 대해 가정의 조건을 만족하는 $Y$를 하나 잡자. $\ell = \lVert Y \rVert_F$, $U = \ell^{-1}Y$라 하고 $m = \lfloor t/\ell \rfloor$라 하자([[floor-function|바닥 함수]]). $m$은 정수이고, 그 항목의 (1)에 의해 $m\ell \le t < m\ell + \ell$이므로 $|m\ell - t| \le \ell < r$이다.
$$
\begin{aligned}
&mY - tV \\
&\quad = (m\ell - t)U + t(U - V)
\end{aligned}
$$
이고 $\lVert U \rVert_F = 1$이므로
$$
\begin{aligned}
&\lVert mY - tV \rVert_F \\
&\quad \le |m\ell - t| + |t|\lVert U - V \rVert_F \\
&\quad < r + |t|r = \delta
\end{aligned}
$$
이다. 둘째 부등호에서 $|m\ell - t| < r$을 썼다. 따라서 $\lVert \exp(mY) - \exp(tV) \rVert_F < \eta$이다. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)에 의해 $\exp(mY)$는 $\exp(Y)$의 거듭제곱이거나 그 역행렬의 거듭제곱이므로 $G$의 원소이다. $\eta$는 임의의 양수이고 $\exp(tV)$는 가역이므로 [[closed-matrix-group|닫힌 행렬군]]의 (1)의 (다)에 의해 $\exp(tV) \in G$이다. $t$는 임의의 실수이므로 $V \in \mathfrak{L}$이다.

**(2)의 증명.** $\mathfrak{L}^\perp$는 $M_{n \times n}(F)$의 $\mathbb{R}$ 위의 부분공간이다(직교 여공간의 (1)). $\mathfrak{L}^\perp = \{O\}$이면 조건을 만족하는 $Y$가 없으므로 $\varepsilon = 1$로 둔다. 이제 $\mathfrak{L}^\perp \ne \{O\}$라 하고
$$
\begin{aligned}
\mathbb{S} = \{&V \in \mathfrak{L}^\perp \\
&: \lVert V \rVert_F = 1\}
\end{aligned}
$$
로 두자. 행렬 공간의 노름과 거리의 (6)에 의해 $\mathfrak{L}^\perp$는 닫힌집합이고, 노름은 연속이므로 $\mathbb{S}$도 닫힌집합이며, 유계이다. 같은 항목의 (5)의 (ii)에 의해 $\mathbb{S}$는 콤팩트이다.

$K \subseteq \mathbb{S}$에 대한 다음 조건을 (나)라 하자.

- (나) 실수 $\varepsilon > 0$이 있어, $0 < \lVert Y \rVert_F < \varepsilon$이고 $\lVert Y \rVert_F^{-1}Y \in K$인 모든 $Y \in \mathfrak{L}^\perp$에서 $\exp(Y) \notin G$이다.

(나)를 만족하는 $\mathbb{S}$의 부분집합 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이다($\varepsilon = 1$). $K$와 $L$이 각각 $\varepsilon_1$, $\varepsilon_2$로 (나)를 만족하면 $K \cup L$은 둘 가운데 크지 않은 것으로 (나)를 만족한다. 곧 $\mathcal{K}$는 [[compact-space|열린 덮개와 콤팩트 공간]]의 (1)의 가정을 만족한다.

$V \in \mathbb{S}$라 하자. $V \ne O$이고 $V \in \mathfrak{L}^\perp$이므로 직교 여공간의 (2)에 의해 $V \notin \mathfrak{L}$이다. (1)의 대우에 의해, 실수 $r > 0$이 있어 (1)의 세 조건을 만족하는 $Y$가 없다. $V$를 원소로 갖는 $\mathbb{S}$의 열린집합 $U_{V,r} = \{W \in \mathbb{S} : \lVert W - V \rVert_F < r\}$는 $\varepsilon = r$로 (나)를 만족한다. $0 < \lVert Y \rVert_F < r$이고 $\lVert Y \rVert_F^{-1}Y \in U_{V,r}$인 $Y$에서 $\exp(Y) \in G$이면 세 조건이 모두 성립하기 때문이다.

그러므로 $\mathcal{K}$에 속하는 $\mathbb{S}$의 열린집합 전체의 집합족 $\mathcal{U}$는 $\mathbb{S}$의 열린 덮개이다. $\mathbb{S}$가 콤팩트이므로 $\bigcup \mathcal{F} = \mathbb{S}$인 유한 부분족 $\mathcal{F} \subseteq \mathcal{U}$가 있다. $\mathcal{F} \subseteq \mathcal{K}$이므로 열린 덮개와 콤팩트 공간의 (1)의 (i)에 의해 $\mathbb{S} \in \mathcal{K}$이다. $\mathbb{S}$에 대한 (나)의 $\varepsilon$이 구하는 것이다. $Y \in \mathfrak{L}^\perp$이고 $0 < \lVert Y \rVert_F$이면 $\lVert Y \rVert_F^{-1}Y \in \mathbb{S}$이기 때문이다.
:::

## 예시와 반례

:::example[평면의 회전군에서 한계를 직접 구하기]
$G = \operatorname{SO}(2)$이면 $\operatorname{Lie}(G)$는 반대칭행렬 전체이고, 실내적 $\operatorname{tr}(B^TA)$에 관한 직교 여공간은 대칭행렬 전체입니다. $Y$가 대칭행렬이면 $\exp(Y)$도 대칭행렬입니다. 대칭인 회전행렬은 $I_2$와 $-I_2$뿐이고, $\exp(Y) = \exp(\frac{1}{2}Y)^T\exp(\frac{1}{2}Y)$이므로 $\exp(Y)$의 대각성분은 $0$ 이상이어서 $-I_2$가 될 수 없습니다. $\exp(Y) = I_2$이면 $Y$의 고윳값이 모두 $0$이고, 대칭행렬은 대각화되므로 $Y = O$입니다. 이 군에서는 어떤 $\varepsilon$을 잡아도 됩니다.
:::

:::example[정수의 거듭제곱으로 된 군]
$G = \{(2^k) : k \in \mathbb{Z}\}$는 $GL_1(\mathbb{R})$의 닫힌 부분군이고 $\operatorname{Lie}(G) = \{O\}$입니다. 직교 여공간은 $M_{1 \times 1}(\mathbb{R})$ 전체입니다. $\exp((y)) \in G$인 것은 $y$가 $\ln 2$의 정수배일 때이므로, (2)의 $\varepsilon$으로 $\ln 2$를 잡을 수 있고 그보다 큰 수는 잡을 수 없습니다.
:::

:::counterexample[닫혀 있지 않은 부분군]
$G = \{(x) : x \in \mathbb{Q}, x > 0\}$은 $GL_1(\mathbb{R})$의 부분군이지만 닫혀 있지 않습니다. 모든 실수 $t$에서 $\exp(ty)$가 유리수인 실수 $y$는 $0$뿐이므로, 이 군에 리 대수의 정의를 그대로 쓰면 $\{O\}$입니다. 그런데 $1$에 얼마든지 가까운 유리수 $x \ne 1$이 있고 $x = \exp(\ln x)$이므로, $O$가 아닌 아무리 작은 $Y$ 가운데에도 $\exp(Y) \in G$인 것이 있습니다. (2)가 깨집니다. 닫혀 있다는 가정은 (1)에서 $\exp(tV)$가 $G$에 든다고 할 때 쓰입니다.
:::

:::counterexample[여공간이 아닌 방향]
(2)를 직교 여공간 밖의 $Y$에까지 넓힐 수는 없습니다. $\operatorname{Lie}(G) \ne \{O\}$이면 $\operatorname{Lie}(G)$의 원소 $X \ne O$에 작은 양수 $s$를 곱한 $sX$는 얼마든지 작고 $\exp(sX) \in G$입니다.
:::

## 확인 질문

:::check[(1)에서 $V = O$일 수 있는가?]
있을 수 없습니다. $\lVert Y \rVert_F^{-1}Y$의 노름은 $1$이므로 $V$의 노름과 $1$의 차는 모든 $r > 0$에 대해 $r$보다 작고, 따라서 $\lVert V \rVert_F = 1$입니다. $V = O$이면 $r = 1$일 때 조건을 만족하는 $Y$가 없습니다.
:::

:::check[$G = GL_n(F)$이면 (2)는 무엇을 말하는가?]
$\operatorname{Lie}(G) = M_{n \times n}(F)$이므로 직교 여공간은 $\{O\}$이고, 조건을 만족하는 $Y$가 없습니다. 그래서 (2)는 아무 $\varepsilon > 0$에서나 성립하고, 내용이 없는 말입니다.
:::
