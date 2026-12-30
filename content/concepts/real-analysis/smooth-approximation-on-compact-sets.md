---
title: 콤팩트 집합 위의 연속 사상의 매끄러운 근사
title_en: "Smooth Approximation of Continuous Maps on Compact Sets"
aliases: ["매끄러운 근사", "smooth approximation"]
kind: theorem
field: real-analysis
msc: ["41A30", "57R12"]
level: undergrad
summary: "콤팩트 집합 K 위의 연속 사상은 ℝᴺ 전체에서 매끄러운 사상으로 원하는 만큼 가깝게 근사할 수 있고, 원점에 대하여 대칭인 K 위의 홀사상은 매끄러운 홀사상으로 근사할 수 있다."
requires: [smooth-map-on-a-subset, compact-space, continuous-map, euclidean-metric-on-rn, continuity-in-metric-spaces, smooth-bump-functions]
proof: full
sources:
  - ref: carbery-brouwer-borsuk-ulam
    loc: "p. 2"
    checked: original
    note: "출처는 연속인 사상에 대한 주장을 매끄러운 사상에 대한 주장으로 바꾸는 데 근사를 쓴다. 이 항목의 진술과 증명은 매끄러운 단위분할로 쓴 것이고, 홀사상은 F(x) 와 −F(−x) 의 평균으로 얻는다."
  - ref: benedetti-differential-topology
    loc: "Theorem 1.7, p. 28; Proposition 5.15, p. 108"
    checked: original
    note: "Theorem 1.7 은 다항식 사상이 콤팩트 집합 위의 근사의 뜻으로 C^k 사상 가운데 조밀하다는 스톤–바이어슈트라스 정리의 진술이고, 증명은 다른 문헌을 가리킨다. Proposition 5.15 는 콤팩트 다양체 사이의 C^r 사상(r ≥ 0)을 매끄러운 사상으로 근사하며, 다항식 사상으로 근사한 뒤 관 근방의 사영으로 과녁에 되돌린다. 예시 '구면으로 가는 사상으로 고치기'가 과녁이 구면일 때의 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 콤팩트는 [[compact-space|콤팩트 공간]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $N$, $P$는 자연수이고 $\mathbb{R}^N$, $\mathbb{R}^P$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^N$이 콤팩트이고 $f : K \to \mathbb{R}^P$가 연속이며 $\varepsilon$이 양수라 하자. 다음이 성립한다.

1. (매끄러운 근사) 매끄러운 사상 $F : \mathbb{R}^N \to \mathbb{R}^P$가 있어, 모든 $x \in K$에서
   $$
   \lVert F(x) - f(x) \rVert < \varepsilon
   $$
   이다.
2. (홀사상의 근사) 모든 $x \in K$에서 $-x \in K$이고 $f(-x) = -f(x)$라 하자. 그러면 (1)의 $F$를 모든 $x \in \mathbb{R}^N$에서 $F(-x) = -F(x)$이도록 잡을 수 있다.
:::

:::english
Let $K \subseteq \mathbb{R}^N$ be compact, $f : K \to \mathbb{R}^P$ continuous and $\varepsilon > 0$.

1. (Smooth approximation) There is a smooth map $F : \mathbb{R}^N \to \mathbb{R}^P$ with $\lVert F(x) - f(x) \rVert < \varepsilon$ for all $x \in K$.
2. (Odd maps) If $-x \in K$ and $f(-x) = -f(x)$ for all $x \in K$, then $F$ can be chosen with $F(-x) = -F(x)$ for all $x \in \mathbb{R}^N$.
:::

## 직관

연속함수는 작은 공 안에서는 거의 상수입니다. 그래서 $K$를 $f$가 거의 변하지 않는 공 몇 개로 덮고, 공마다 $f$의 값 하나를 대표로 잡은 다음, 단위분할로 대표값들을 섞습니다. 어느 점에서든 실제로 섞이는 것은 그 점을 품는 공들의 대표값뿐이고, 그것들은 모두 $f(x)$에 가깝습니다. 가까운 값들의 평균도 가깝습니다. 섞는 몫이 매끄러우므로 결과도 매끄럽습니다.

연속인 사상에는 정칙값이나 미분을 말할 수 없습니다. 이 정리는 그런 사상을 원하는 만큼 가까운 매끄러운 사상으로 바꾸어, 매끄러운 사상에 대한 사실을 연속 사상으로 옮기는 다리입니다.

## 증명

:::idea
$f$의 값이 중심에서의 값과 $\varepsilon$보다 덜 다른 공들로 $K$를 덮고, 유한 개만 남긴 뒤 단위분할로 중심에서의 값들을 섞는다. 홀사상이면 $F(x)$와 $-F(-x)$를 평균한다.
:::

:::hint
$x \in K$에서 $f(x) = \chi_1(x)f(x) + \cdots + \chi_q(x)f(x)$로 쓰고, $F(x) - f(x)$를 항마다 견주어 보라.
:::

:::proof
**(1).** $K = \emptyset$이면 $F$를 값이 $0_{\mathbb{R}^P}$인 상수 사상으로 둔다. $K \ne \emptyset$이라 하자. $p \in K$이고 $r > 0$이며, $\lVert x - p \rVert < r$인 모든 $x \in K$에서 $\lVert f(x) - f(p) \rVert < \varepsilon$인 열린 공 $B(p, r)$ 전체의 족을 생각한다. $f$가 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)에 의해 모든 $p \in K$가 그런 공의 중심이고, 이 족은 $K$를 덮는다. [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개 $U_i = B(p_i, r_i)$ ($i = 1, \dots, q$)가 $K$를 덮는다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $U_1, \dots, U_q$에 딸린 $K$의 매끄러운 단위분할 $\chi_1, \dots, \chi_q$가 있다. $x \in \mathbb{R}^N$에서
$$
\begin{aligned}
F(x) &= \chi_1(x)f(p_1) + \cdots \\
&\quad + \chi_q(x)f(p_q)
\end{aligned}
$$
로 정하면 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)에 의해 $F$는 매끄럽다. $x \in K$라 하자. $\chi_1(x) + \cdots + \chi_q(x) = 1$이므로
$$
\begin{aligned}
&\lVert F(x) - f(x) \rVert \\
&\le \chi_1(x)\lVert f(p_1) - f(x) \rVert + \cdots \\
&\quad + \chi_q(x)\lVert f(p_q) - f(x) \rVert
\end{aligned}
$$
이다. $\chi_i(x) > 0$이면 $x \in U_i$이므로 $\lVert f(p_i) - f(x) \rVert < \varepsilon$이다. $\chi_i(x) = 0$인 항은 $0$이고, 합이 $1$이므로 $\chi_i(x) > 0$인 $i$가 적어도 하나 있다. 따라서 오른쪽은 $(\chi_1(x) + \cdots + \chi_q(x))\varepsilon = \varepsilon$보다 작다.

**(2).** (1)의 사상을 $F_0$라 하고 $F(x) = \frac{1}{2}(F_0(x) - F_0(-x))$로 정한다. $F$는 매끄럽고 $F(-x) = -F(x)$이다. $x \in K$이면 $-x \in K$이고 $f(x) = \frac{1}{2}(f(x) - f(-x))$이므로
$$
\begin{aligned}
&\lVert F(x) - f(x) \rVert \\
&\le \tfrac{1}{2}\lVert F_0(x) - f(x) \rVert \\
&\quad + \tfrac{1}{2}\lVert F_0(-x) - f(-x) \rVert < \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[절댓값을 매끄럽게 근사하기]
$K = \{te_1 : -1 \le t \le 1\}$이고 $f(te_1) = |t|e_1$이면, $\delta > 0$에 대하여 $F(te_1) = \sqrt{t^2 + \delta^2}\,e_1$은 매끄럽습니다. 근호 안이 늘 양수이기 때문입니다. $|t| \le \sqrt{t^2 + \delta^2} \le |t| + \delta$이므로 $\delta < \varepsilon$이면 (1)의 근사가 됩니다. 꺾인 자리 $t = 0$에서 차이가 $\delta$로 가장 큽니다.
:::

:::example[구면으로 가는 사상으로 고치기]
모든 $x \in K$에서 $\lVert f(x) \rVert = 1$이고 $\varepsilon \le 1$이라 합시다. (1)의 $F$는 $K$에서 $\lVert F(x) \rVert > 1 - \varepsilon \ge 0$이므로 영벡터가 되지 않고, $G(x) = \lVert F(x) \rVert^{-1}F(x)$는 $K$ 위의 매끄러운 사상이며 $\lVert G(x) \rVert = 1$입니다. 또
$$
\begin{aligned}
&\lVert G(x) - f(x) \rVert \\
&\le \lVert G(x) - F(x) \rVert + \lVert F(x) - f(x) \rVert \\
&< 2\varepsilon
\end{aligned}
$$
입니다. $\lVert G(x) - F(x) \rVert = \bigl|1 - \lVert F(x) \rVert\bigr| < \varepsilon$이기 때문입니다. $f$가 홀사상이면 (2)의 $F$에서 만든 $G$도 홀사상입니다.
:::

:::counterexample[오차를 0으로 할 수는 없다]
$f(te_1) = |t|e_1$에 대하여 $K$에서 $F = f$인 매끄러운 $F : \mathbb{R}^1 \to \mathbb{R}^1$은 없습니다. $-1 < t < 1$에서 $F$의 성분이 $|t|$인데 $|t|$는 $0$에서 미분가능하지 않기 때문입니다. $\varepsilon$을 줄일 때마다 $F$를 새로 골라야 하고, 그 극한이 매끄럽다는 보장은 없습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $K$가 콤팩트라는 것은 어디에 쓰였는가?]
$f$가 거의 상수인 공들 가운데 유한 개로 $K$를 덮는 데, 그리고 그 유한 개에 딸린 단위분할을 잡는 데 쓰였습니다. 유한 개이므로 $F$는 매끄러운 함수의 유한 합이고, 매끄러움이 규칙에서 바로 나옵니다.
:::

:::check[$f$의 모든 값이 볼록집합 $D \subseteq \mathbb{R}^P$에 들면 (1)의 증명에서 만든 $F$의 $K$에서의 값도 $D$에 드는가?]
듭니다. $x \in K$이면 $F(x)$는 $D$의 점 $f(p_1), \dots, f(p_q)$에 $0$ 이상이고 합이 $1$인 몫 $\chi_i(x)$를 곱해 더한 것이므로 볼록집합 $D$의 원소입니다. $K$ 밖에서는 몫의 합이 $1$보다 작을 수 있으므로 이 말을 할 수 없습니다.
:::
