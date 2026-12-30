---
title: 상자 차원의 성질
title_en: Properties of Box Dimension
aliases: [상자 차원의 단조성, 상자 차원과 립시츠 사상, 상자 차원과 횔더 조건, monotonicity of box dimension, box dimension under Lipschitz maps]
kind: theorem
field: measure-theory
msc: ["28A80"]
level: undergrad
summary: "상자 차원이 포함 관계를 지키고 폐포에서 변하지 않으며, 위 상자 차원은 유한 합집합에서 최댓값이 되고, 횔더 조건을 만족하는 사상과 립시츠 사상에서 차원이 어떻게 눌리는지를 증명한다."
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, mathematical-induction, floor-function, archimedean-property, rational-and-irrational-numbers, rationals-are-dense, open-and-closed-sets-of-reals, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, natural-logarithm, real-power, interior-and-closure, open-set-in-metric-space, open-ball, compact-metric-closed-and-bounded, diameter, totally-bounded, lipschitz-map, euclidean-metric-on-rn, closed-box-in-rn, covering-number-at-a-scale, box-dimension]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "2절의 단조성 (2.5) (p.5), 3절의 폐포 (3.1)–(3.4) (p.5–6), 6절의 합집합 (6.1) (p.7), 17절 Lipschitz mappings 의 (17.1)–(17.4) (p.17), 19절 (19.1)–(19.3) (p.18), 40절 (40.1), (40.6) (p.36–37)"
    checked: original
    note: "출처는 하우스도르프 측도와 유한 덮개로 정한 양에 대해 같은 꼴의 성질을 적는다. 덮개는 부분집합의 덮개이기도 하고, 두 집합의 덮개를 합치면 합집합의 덮개가 되며, 유한 덮개의 집합들을 폐포로 바꾸면 폐포의 덮개가 되고, k-립시츠 사상은 지름을 k 배 이하로 보내며, 차수가 a 인 횔더 조건을 만족하는 사상은 지름을 그 a제곱의 k 배 이하로 보낸다. 이 항목의 (1)–(5)는 이 생각들을 덮개 수에 쓴다. (5)의 둘째 문장은 (19.3)과 같은 꼴이다. 상자 차원에 대한 진술과 증명은 이 사이트에서 썼다."
  - ref: shmerkin-projections-of-fractals
    loc: "5.3절 Proposition 5.5 의 증명 (p.13)"
    checked: original
    note: "출처는 위 상자 차원을 민코프스키 차원과 같은 말로 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
아래 상자 차원 $\underline{\dim}_{\mathrm B}$, 위 상자 차원 $\overline{\dim}_{\mathrm B}$, 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다. $n$, $m$은 자연수이고 $\mathbb{R}^n$과 $\mathbb{R}^m$에는 유클리드 거리를 준다. $E$는 $\mathbb{R}^n$의 공집합이 아닌 유계인 부분집합이다. (1)–(3)은 $\mathbb{R}^n$을 보통 거리의 $\mathbb{R}$로 바꾸어도 성립한다.

1. (단조) $T$가 $E$의 공집합이 아닌 부분집합이면 $\underline{\dim}_{\mathrm B} T \le \underline{\dim}_{\mathrm B} E$이고 $\overline{\dim}_{\mathrm B} T \le \overline{\dim}_{\mathrm B} E$이다.
2. (폐포) $\overline{E}$는 공집합이 아니고 유계이며 $\underline{\dim}_{\mathrm B} \overline{E} = \underline{\dim}_{\mathrm B} E$, $\overline{\dim}_{\mathrm B} \overline{E} = \overline{\dim}_{\mathrm B} E$이다.
3. (유한 합집합) $N$이 자연수이고 $E_1, \dots, E_N$이 $\mathbb{R}^n$의 공집합이 아닌 유계인 부분집합이면
   $$
   \begin{aligned}
   &\overline{\dim}_{\mathrm B}(E_1 \cup \dots \cup E_N) \\
   &\ = \max_{1 \le i \le N} \overline{\dim}_{\mathrm B} E_i, \\
   &\underline{\dim}_{\mathrm B}(E_1 \cup \dots \cup E_N) \\
   &\ \ge \max_{1 \le i \le N} \underline{\dim}_{\mathrm B} E_i
   \end{aligned}
   $$
   이다. $E_1, \dots, E_N$이 모두 상자 차원을 가지면 합집합도 상자 차원을 갖고, 그 값은 $\dim_{\mathrm B} E_1, \dots, \dim_{\mathrm B} E_N$의 최댓값이다.
4. (횔더 조건) $\eta > 0$과 $L \ge 0$이 실수이고, $f : E \to \mathbb{R}^m$이 $E$의 서로 다른 모든 점 $x$, $y$에서 $\lVert f(x) - f(y) \rVert \le L \lVert x - y \rVert^{\eta}$을 만족하면, $f(E)$는 공집합이 아니고 유계이며
   $$
   \begin{aligned}
   \underline{\dim}_{\mathrm B} f(E) &\le \frac{1}{\eta}\,\underline{\dim}_{\mathrm B} E, \\
   \overline{\dim}_{\mathrm B} f(E) &\le \frac{1}{\eta}\,\overline{\dim}_{\mathrm B} E
   \end{aligned}
   $$
   이다.
5. (립시츠 사상) $f : E \to \mathbb{R}^m$이 [[lipschitz-map|립시츠 사상]]이면 $\underline{\dim}_{\mathrm B} f(E) \le \underline{\dim}_{\mathrm B} E$이고 $\overline{\dim}_{\mathrm B} f(E) \le \overline{\dim}_{\mathrm B} E$이다. 실수 $c > 0$과 $L$이 있어 $E$의 모든 점 $x$, $y$에서 $c\lVert x - y \rVert \le \lVert f(x) - f(y) \rVert \le L\lVert x - y \rVert$이면 두 부등식은 모두 등식이다.
6. (거리를 일정한 비로 바꾸는 사상) 실수 $r > 0$이 있어 $f : E \to \mathbb{R}^m$이 $E$의 모든 점 $x$, $y$에서 $\lVert f(x) - f(y) \rVert = r\lVert x - y \rVert$를 만족하면 $\underline{\dim}_{\mathrm B} f(E) = \underline{\dim}_{\mathrm B} E$이고 $\overline{\dim}_{\mathrm B} f(E) = \overline{\dim}_{\mathrm B} E$이다. 특히 $p \in \mathbb{R}^n$이면 $\{rx + p : x \in E\}$의 두 상자 차원은 $E$의 것과 같다.
7. (내부가 있는 집합) $\operatorname{Int} E \ne \emptyset$이면 $\dim_{\mathrm B} E = n$이다.
:::

:::english
The lower box dimension $\underline{\dim}_{\mathrm B}$, the upper box dimension $\overline{\dim}_{\mathrm B}$ and the box dimension $\dim_{\mathrm B}$ are those of the entry on box dimension. $n$, $m$ are natural numbers, and $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the euclidean metric. $E$ is a nonempty bounded subset of $\mathbb{R}^n$. Statements (1)–(3) also hold with $\mathbb{R}^n$ replaced by $\mathbb{R}$ with the usual metric.

1. (Monotonicity) If $T$ is a nonempty subset of $E$, then $\underline{\dim}_{\mathrm B} T \le \underline{\dim}_{\mathrm B} E$ and $\overline{\dim}_{\mathrm B} T \le \overline{\dim}_{\mathrm B} E$.
2. (Closure) $\overline{E}$ is nonempty and bounded, $\underline{\dim}_{\mathrm B} \overline{E} = \underline{\dim}_{\mathrm B} E$, and $\overline{\dim}_{\mathrm B} \overline{E} = \overline{\dim}_{\mathrm B} E$.
3. (Finite unions) If $N$ is a natural number and $E_1, \dots, E_N$ are nonempty bounded subsets of $\mathbb{R}^n$, then
   $$
   \begin{aligned}
   &\overline{\dim}_{\mathrm B}(E_1 \cup \dots \cup E_N) \\
   &\ = \max_{1 \le i \le N} \overline{\dim}_{\mathrm B} E_i, \\
   &\underline{\dim}_{\mathrm B}(E_1 \cup \dots \cup E_N) \\
   &\ \ge \max_{1 \le i \le N} \underline{\dim}_{\mathrm B} E_i.
   \end{aligned}
   $$
   If $E_1, \dots, E_N$ all have a box dimension, so does the union, and its value is the maximum of $\dim_{\mathrm B} E_1, \dots, \dim_{\mathrm B} E_N$.
4. (Hölder condition) Let $\eta > 0$ and $L \ge 0$ be real, and let $f : E \to \mathbb{R}^m$ satisfy $\lVert f(x) - f(y) \rVert \le L \lVert x - y \rVert^{\eta}$ for all distinct points $x$, $y$ of $E$. Then $f(E)$ is nonempty and bounded, and
   $$
   \begin{aligned}
   \underline{\dim}_{\mathrm B} f(E) &\le \frac{1}{\eta}\,\underline{\dim}_{\mathrm B} E, \\
   \overline{\dim}_{\mathrm B} f(E) &\le \frac{1}{\eta}\,\overline{\dim}_{\mathrm B} E.
   \end{aligned}
   $$
5. (Lipschitz maps) If $f : E \to \mathbb{R}^m$ is a Lipschitz map, then $\underline{\dim}_{\mathrm B} f(E) \le \underline{\dim}_{\mathrm B} E$ and $\overline{\dim}_{\mathrm B} f(E) \le \overline{\dim}_{\mathrm B} E$. If there are reals $c > 0$ and $L$ with $c\lVert x - y \rVert \le \lVert f(x) - f(y) \rVert \le L\lVert x - y \rVert$ for all points $x$, $y$ of $E$, then both inequalities are equalities.
6. (Maps changing distances by a constant ratio) If there is a real $r > 0$ such that $f : E \to \mathbb{R}^m$ satisfies $\lVert f(x) - f(y) \rVert = r\lVert x - y \rVert$ for all points $x$, $y$ of $E$, then $\underline{\dim}_{\mathrm B} f(E) = \underline{\dim}_{\mathrm B} E$ and $\overline{\dim}_{\mathrm B} f(E) = \overline{\dim}_{\mathrm B} E$. In particular, for $p \in \mathbb{R}^n$, the two box dimensions of $\{rx + p : x \in E\}$ are those of $E$.
7. (Sets with interior) If $\operatorname{Int} E \ne \emptyset$, then $\dim_{\mathrm B} E = n$.
:::

## 직관

차원이라는 이름을 달려면 지켜야 할 것들이 있습니다. 집합이 커지면 차원이 줄지 않아야 하고, 확대하거나 옮겨도 그대로여야 하며, 공간의 한 덩어리를 품은 집합은 공간의 차원을 가져야 합니다. 상자 차원은 이것을 모두 지킵니다.

폐포에서 변하지 않는다는 (2)는 조금 뜻밖일 수 있습니다. 덮개의 집합을 폐포로 바꾸어도 지름이 그대로이기 때문입니다. 그래서 상자 차원은 집합과 그 집합이 촘촘히 채우는 자리를 구별하지 못합니다.

립시츠 사상은 지름이 $\delta$인 조각을 지름이 $L\delta$ 이하인 조각으로 보냅니다. 조각의 개수는 늘지 않고 눈금만 상수배로 바뀌므로 차원은 늘지 않습니다. 횔더 조건에서는 지름 $\delta$가 $L\delta^{\eta}$까지 커질 수 있습니다. $\eta < 1$이면 작은 $\delta$에 견주어 훨씬 큰 값이고, 그만큼 상의 차원이 커질 여지가 생깁니다. $\frac{1}{\eta}$배가 그 한계입니다.

## 증명

:::idea
(1)–(3)은 덮개 수의 부등식을 지수의 부등식으로 옮긴 것입니다. (4)는 $E$의 눈금 $\delta$의 덮개를 $f$로 옮기면 $f(E)$의 눈금 $L\delta^{\eta}$의 덮개가 된다는 것을 쓰고, 나머지는 (4)와 (1)에서 나옵니다.
:::

:::hint
(4)의 위 상자 차원에서는 $f(E)$의 눈금 $2^{-k}$에서 시작해 $L\delta^{\eta} = 2^{-k}$인 $\delta$를 고르십시오. 아래 상자 차원에서는 $E$의 덮개 수가 작은 눈금 $2^{-j}$에서 시작하십시오.
:::

:::hint
(7)은 $E$ 안에 비퇴화 닫힌 상자가 하나 있다는 것만 보이면 됩니다.
:::

:::proof
"덮개 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]], "차원 (n)"은 [[box-dimension]]의 번호이다. 차원 (1)의 수열은 모두 $b = 2$로 쓴다.

**1의 증명.** 덮개 (3)의 (i)에 의해 모든 자연수 $k$에서 $\operatorname{cvn}_k(T) \le \operatorname{cvn}_k(E)$이다. 차원 (1)의 (vi)을 $C = 1$, $c = 0$으로 쓴다.

**2의 증명.** 덮개 (3)의 (iii)에 의해 $\overline{E}$는 완전유계이므로 [[totally-bounded]]의 (1)에 의해 유계이고, 모든 $k$에서 $\operatorname{cvn}_k(\overline{E}) = \operatorname{cvn}_k(E)$이다.

**3의 증명.** $F = E_1 \cup \dots \cup E_N$이라 하고 $\mu$를 $\overline{\dim}_{\mathrm B} E_i$들의 최댓값이라 하자. $F$는 유계인 집합 유한 개의 합집합이므로 유계이다. (1)에 의해 모든 $i$에서 $\overline{\dim}_{\mathrm B} F \ge \overline{\dim}_{\mathrm B} E_i$이고 $\underline{\dim}_{\mathrm B} F \ge \underline{\dim}_{\mathrm B} E_i$이다. 거꾸로 $t > \mu$라 하자. $i$마다 차원 (1)의 (i)의 자연수 $K_i$를 가장 작은 것으로 잡고 $K = \max\{K_1, \dots, K_N\}$이라 하면, $k \ge K$에서 덮개 (3)의 (ii)를 되풀이해
$$
\begin{aligned}
&\operatorname{cvn}_k(F) \\
&\quad \le \operatorname{cvn}_k(E_1) + \dots + \operatorname{cvn}_k(E_N) \\
&\quad \le N 2^{kt}
\end{aligned}
$$
을 얻는다. 차원 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} F \le t$이다. $t > \mu$인 $t$는 아무것이나 좋으므로 $\overline{\dim}_{\mathrm B} F \le \mu$이다. 모든 $E_i$가 상자 차원을 가지면 $\mu$는 $\underline{\dim}_{\mathrm B} E_i$들의 최댓값이기도 하므로 $\mu \le \underline{\dim}_{\mathrm B} F \le \overline{\dim}_{\mathrm B} F = \mu$이다.

**4의 증명.** $L$을 $\max\{L, 1\}$로 바꾸어도 가정이 성립하므로 $L \ge 1$이라 하자. 먼저 모든 $\delta > 0$에서
$$
\operatorname{cvn}(f(E), L\delta^{\eta}) \le \operatorname{cvn}(E, \delta)
\qquad (\ast)
$$
임을 보인다. 덮개 (1)의 (iii)의 $A_1, \dots, A_N \subseteq E$를 잡으면 $f(E) = f(A_1) \cup \dots \cup f(A_N)$이다. $x, y \in A_j$가 서로 다르면 $\lVert x - y \rVert \le \delta$이므로 $\lVert f(x) - f(y) \rVert \le L\delta^{\eta}$이고, $x = y$이면 왼쪽이 $0$이다. 따라서 $f(A_j)$는 유계이고 [[diameter]]의 (2)의 (iii)에 의해 지름이 $L\delta^{\eta}$ 이하이다. $f(E)$는 유계인 집합 유한 개의 합집합이므로 유계이고, $(\ast)$가 성립한다.

*위 상자 차원.* $t > \overline{\dim}_{\mathrm B} E$라 하고 차원 (3)의 (i)의 $C$를 잡는다. 자연수 $k$에 대하여 $\delta = (2^{-k}/L)^{1/\eta}$으로 두면 $0 < \delta \le 1$이고 $L\delta^{\eta} = 2^{-k}$이다. $(\ast)$에 의해
$$
\begin{aligned}
\operatorname{cvn}_k(f(E)) &\le \operatorname{cvn}(E, \delta) \\
&\le C\delta^{-t} = C L^{t/\eta}\, 2^{kt/\eta}
\end{aligned}
$$
이고, 차원 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} f(E) \le t/\eta$이다.

*아래 상자 차원.* $t > \underline{\dim}_{\mathrm B} E$라 하자. $t > 0$이다. $\lambda = \dfrac{\ln L}{\ln 2} \ge 0$으로 두면 $L = 2^{\lambda}$이다. $K$를 자연수라 하고, $j\eta - \lambda \ge K$인 $j$만 보자. 충분히 큰 $j$는 모두 그러하므로, 차원 (1)의 (iv)에 의해 그런 $j$ 가운데 $\operatorname{cvn}_j(E) < 2^{jt}$인 것이 있다. $k = \lfloor j\eta - \lambda \rfloor$로 두면 $k \ge K$이고 $L 2^{-j\eta} = 2^{-(j\eta - \lambda)} \le 2^{-k}$이다. 덮개 (2)와 $\delta = 2^{-j}$에서의 $(\ast)$에 의해
$$
\begin{aligned}
\operatorname{cvn}_k(f(E)) &\le \operatorname{cvn}(f(E), L2^{-j\eta}) \\
&\le \operatorname{cvn}_j(E) < 2^{jt}
\end{aligned}
$$
이다. $j\eta - \lambda < k + 1$이므로 $j < (k + 1 + \lambda)/\eta$이고, $2^{jt} < 2^{(1 + \lambda)t/\eta}\, 2^{kt/\eta}$이다. $K$는 아무것이나 좋으므로 차원 (1)의 (v)에 의해 $\underline{\dim}_{\mathrm B} f(E) \le t/\eta$이다.

$t$를 각각의 차원보다 큰 아무 수로 잡아도 되므로 두 부등식을 얻는다.

**5의 증명.** 첫 문장은 (4)에서 $\eta = 1$인 경우이다. 둘째 문장의 가정에서 $f(x) = f(y)$이면 $c\lVert x - y \rVert \le 0$이므로 $x = y$이다. 곧 $f : E \to f(E)$는 전단사이고, 그 역함수 $g : f(E) \to E$는 $f(E)$의 모든 점 $u$, $v$에서 $\lVert g(u) - g(v) \rVert \le c^{-1}\lVert u - v \rVert$를 만족한다. 첫 문장을 $f$와 $g$에 쓰면 등식이다.

**6의 증명.** (5)에서 $c = L = r$인 경우이다. $f(x) = rx + p$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $\lVert f(x) - f(y) \rVert = r\lVert x - y \rVert$이다.

**7의 증명.** $p \in \operatorname{Int} E$라 하자. 내부는 열린집합이므로 $B(p, \rho) \subseteq E$인 $\rho > 0$이 있다. $s = \rho/(2n)$으로 두고, 모든 $i$에서 $|x_i - p_i| \le s$인 $x \in \mathbb{R}^n$ 전체의 집합을 $R$라 하자. 이것은 비퇴화 닫힌 상자이고, 유클리드 거리의 (3)의 (iii)에 의해 $x \in R$이면 $\lVert x - p \rVert \le ns = \rho/2 < \rho$이므로 $R \subseteq E$이다. 차원 (4)의 (ii)와 (1), 차원 (2)에 의해
$$
\begin{aligned}
n = \dim_{\mathrm B} R &\le \underline{\dim}_{\mathrm B} E \\
&\le \overline{\dim}_{\mathrm B} E \le n
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[선분과 정사각형의 합집합]
$\mathbb{R}^2$에서 $E_1 = \{(t, 0) : 0 \le t \le 5\}$이고 $E_2$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자이면 $\dim_{\mathrm B} E_1 = 1$, $\dim_{\mathrm B} E_2 = 2$입니다. (3)에 의해 $\dim_{\mathrm B}(E_1 \cup E_2) = 2$입니다. 차원은 더해지지 않고, 가장 큰 조각의 것이 됩니다.
:::

:::example[포물선의 한 조각]
$E = \{(t, t^2) : 0 \le t \le 1\} \subseteq \mathbb{R}^2$는 선분 $\{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$의 $f(te_1) = (t, t^2)$에 의한 상입니다. $0 \le t, s \le 1$이면 $|t^2 - s^2| = (t + s)|t - s| \le 2|t - s|$이므로 $\lVert f(te_1) - f(se_1) \rVert$는 $|t - s|$ 이상 $\sqrt{5}\,|t - s|$ 이하입니다. (5)에 의해 $\dim_{\mathrm B} E = 1$입니다.
:::

:::counterexample[립시츠 사상이 차원을 줄이는 경우]
$\mathbb{R}^2$의 닫힌 상자 $R = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$에서 $f(x) = x_1 e_1 \in \mathbb{R}^1$은 립시츠 사상이고, 상은 선분입니다. $\dim_{\mathrm B} R = 2$이지만 $\dim_{\mathrm B} f(R) = 1$입니다. (5)의 첫 문장은 등식이 아닐 수 있습니다.
:::

:::counterexample[내부가 없는데 차원이 n 인 집합]
$E = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1,\ x_1 \in \mathbb{Q}\}$의 내부는 공집합입니다. $E$의 점마다 아무리 가까운 곳에도 첫째 좌표가 무리수인 점이 있기 때문입니다. 그러나 $\overline{E}$는 닫힌 정사각형이므로 (2)에 의해 $\dim_{\mathrm B} E = 2$입니다. (7)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$f : E \to \mathbb{R}^m$이 $E$의 서로 다른 모든 점에서 $\lVert f(x) - f(y) \rVert \le 7\lVert x - y \rVert^{1/2}$을 만족하고 $\dim_{\mathrm B} E = 1$이면, $f(E)$의 위 상자 차원으로 가능한 가장 큰 값은 얼마 이하인가?]
(4)에서 $\eta = \frac{1}{2}$이므로 $2$ 이하입니다. $m = 1$이면 [[box-dimension]]의 (2)에 의해 $1$ 이하이기도 합니다.
:::

:::check[$E$가 유계인 $\mathbb{R}^2$의 부분집합이고 $\overline{\dim}_{\mathrm B} E < 2$이면 $E$는 공집합이 아닌 열린집합을 포함할 수 있는가?]
없습니다. 공집합이 아닌 열린집합 $V \subseteq E$가 있으면 $\operatorname{Int} E \ne \emptyset$이므로 (7)에 의해 $\dim_{\mathrm B} E = 2$입니다.
:::
