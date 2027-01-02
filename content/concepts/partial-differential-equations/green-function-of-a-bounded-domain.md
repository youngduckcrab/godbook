---
title: 유계 열린집합의 그린 함수
title_en: Green's Function of a Bounded Open Set
aliases: [영역의 그린 함수, 디리클레 문제의 그린 함수, 라플라시안의 그린 함수, Green's function for the Laplacian, Dirichlet Green function]
kind: definition
field: partial-differential-equations
msc: ["35J08", "35J25", "31B10"]
level: grad
summary: "경계의 모든 점에 바깥에서 공을 붙일 수 있는 유계 열린집합 Ω 에서, 점 y 에 극을 둔 기본해에서 경계값이 같은 조화함수를 빼 경계에서 0 이 되게 한 함수를 Ω 의 그린 함수라 한다. 이 함수가 하나로 정해지는 것, 부호와 크기, 극에 대한 연속성, 영역이 커질 때의 단조성을 증명하고, 경계값이 연속함수인 디리클레 문제가 언제나 풀린다는 것도 보인다."
requires: [fundamental-solution-of-the-laplacian, boundary-continuity-by-barriers, classical-solvability-of-the-poisson-problem, maximum-principle-on-a-compact-set, weighted-means-of-superharmonic-functions, harmonic-function-in-rn, interior-estimates-for-harmonic-functions, weyl-lemma, stone-weierstrass-theorem, smooth-bump-functions, green-function-of-a-disc, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, uniformly-cauchy-sequence-of-maps, uniform-limit-of-continuous-maps, extreme-value-theorem-for-compact-spaces, mean-value-inequality, connected-component, convex-set, diameter, interior-and-closure, boundary, open-ball, compact-space, heine-borel-in-rn, norm-in-inner-product-space, smooth-map-on-a-subset]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Green’s Functions 절, 정의 laplace.tex:1179–1196, 구간의 예 laplace.tex:1198–1249, 유일성 laplace.tex:1251–1259, 존재(label laplace_GreenExist) laplace.tex:1261–1305; Existence of Green’s Functions 절, elliptic.tex:6254–6335"
    checked: original
    note: "출처는 x 를 고정하고 y 에 대해 조화인 함수로 정의하며, 존재는 페론 방법으로 얻은 디리클레 문제의 해에서 끌어낸다. elliptic.tex 의 절은 같은 정리를 약한 해의 경계까지의 매끄러움으로 다시 증명한다. 구간 (0, L)의 그린 함수는 이 항목의 (5)의 (ii)와 같다. 이 항목은 극 y 를 고정하고 x 에 대해 조화인 함수로 적고, 존재는 약한 해에서 얻은 고전적 해의 존재 정리에서 끌어낸다. 부호는 출처와 같이 lap u = f 에 맞춘다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기본해 $\mathfrak{v}$와 그 상수 $\kappa_n$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 바깥 공 조건은 [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\operatorname{diam}$은 [[diameter|지름]], 연결 성분은 [[connected-component|연결 성분]]의 것이다.

$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $\partial\Omega$의 모든 점에서 바깥 공 조건을 만족한다고 하자. $n$은 임의의 자연수이고 $\Omega$는 연결이 아니어도 된다.

**그린 함수.** $y \in \Omega$에 대하여, $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며 $\partial\Omega$의 모든 점 $x$에서
$$
w_y(x) = \mathfrak{v}(x - y)
$$
인 함수 $w_y : \overline{\Omega} \to \mathbb{R}$는 아래 (1)에 의해 정확히 하나 있다. $y \in \Omega$, $x \in \overline{\Omega}$, $x \ne y$일 때
$$
\mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)
$$
로 정한 함수 $\mathfrak{G}_\Omega$를 $\Omega$의 **그린 함수**(Green's function)라 하고, $y$를 그 **극**(pole)이라 한다. $x \in \partial\Omega$이면 $\mathfrak{G}_\Omega(x, y) = 0$이다.

다음이 성립한다. (1)–(5)에서 $y \in \Omega$이다.

1. (정해진다) $w_y$는 정확히 하나 있다.
2. (부호와 크기) $n \ge 2$라 하고, $\Omega$의 연결 성분 가운데 $y$를 포함하는 것을 $V$라 하자.
   - (i) $x \in \Omega$, $x \ne y$이면 $\mathfrak{G}_\Omega(x, y) \le 0$이다. $x \in V$이면 $\mathfrak{G}_\Omega(x, y) < 0$이고, $x \notin V$이면 $\mathfrak{G}_\Omega(x, y) = 0$이다.
   - (ii) $n \ge 3$이면 $\mathfrak{v}(x - y) \le \mathfrak{G}_\Omega(x, y)$이다.
   - (iii) $n = 2$이면
     $$
     \frac{1}{2\pi}\ln\frac{\lVert x - y \rVert}{\operatorname{diam}\Omega} \le \mathfrak{G}_\Omega(x, y)
     $$
     이다.
3. (극에 대한 연속) $(x, y)$에서의 값이 $w_y(x)$인 함수 $\overline{\Omega} \times \Omega \to \mathbb{R}$는 연속이다.
4. (영역에 대한 단조성) $\Omega'$도 $\Omega$와 같은 가정을 만족하고 $\Omega \subseteq \Omega'$이면, $x \in \overline{\Omega}$, $x \ne y$에서
   $$
   \mathfrak{G}_{\Omega'}(x, y) \le \mathfrak{G}_\Omega(x, y)
   $$
   이다.
5. (앞의 것과의 관계)
   - (i) $n = 2$이고 $\Omega = B(0, 1)$이면 $\mathfrak{G}_\Omega$는 [[green-function-of-a-disc|원판의 그린 함수]]의 $\mathfrak{G}$와 같다.
   - (ii) $n = 1$이라 하자. $y$를 포함하는 $\Omega$의 연결 성분은 열린구간 $(a, b)$이고, $x \in [a, b]$이면
     $$
     \begin{aligned}
     &\mathfrak{G}_\Omega(x, y) = -\frac{1}{b - a} \\
     &\ \cdot (\min(x, y) - a) \\
     &\ \cdot (b - \max(x, y))
     \end{aligned}
     $$
     이며 나머지 $x$에서는 $0$이다. 여기서는 $x = y$에서도 이 식으로 값을 정한다. 특히 $\Omega = (0, L)$이면 $-\min(x, y)(L - \max(x, y))/L$이다.
6. (연속인 경계값) $g : \partial\Omega \to \mathbb{R}$가 연속이면, $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며 $\partial\Omega$에서 $g$와 같은 함수가 정확히 하나 있다.
7. (폐포의 내부) $\overline{\Omega}$는 콤팩트이고 그 내부는 $\Omega$이며 그 경계는 $\partial\Omega$이다. 따라서 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]를 $K = \overline{\Omega}$, $O = \Omega$로 쓸 수 있다.

부호는 $\operatorname{lap} u = f$에 맞춘 것이다. $-\operatorname{lap} u = f$에 맞춘 문헌의 그린 함수는 부호가 반대이다.
:::

:::english
The fundamental solution $\mathfrak{v}$ and its constant $\kappa_n$ are those of the entry on the fundamental solution of the Laplacian, the exterior ball condition is that of the entry on barriers, and harmonic functions are those of the entry on harmonic functions on $\mathbb{R}^n$. $\overline{\Omega}$ is the closure, $\partial\Omega$ the boundary, $B(p, r)$ and $C(p, r)$ are the open and closed balls, $\operatorname{diam}$ is the diameter, and connected components are those of the entry on connected components.

Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$ satisfying the exterior ball condition at every point of $\partial\Omega$. Here $n$ is any natural number and $\Omega$ need not be connected.

**Green's function.** For $y \in \Omega$ there is, by (1) below, exactly one function $w_y : \overline{\Omega} \to \mathbb{R}$ that is continuous on $\overline{\Omega}$, harmonic in $\Omega$, and satisfies $w_y(x) = \mathfrak{v}(x - y)$ at every point $x$ of $\partial\Omega$. The function $\mathfrak{G}_\Omega$ defined for $y \in \Omega$, $x \in \overline{\Omega}$, $x \ne y$ by $\mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)$ is called the **Green's function** of $\Omega$, and $y$ is called its **pole**. If $x \in \partial\Omega$, then $\mathfrak{G}_\Omega(x, y) = 0$.

The following hold. In (1)–(5), $y \in \Omega$.

1. (It is determined) There is exactly one $w_y$.
2. (Sign and size) Let $n \ge 2$ and let $V$ be the connected component of $\Omega$ containing $y$.
   - (i) If $x \in \Omega$ and $x \ne y$, then $\mathfrak{G}_\Omega(x, y) \le 0$. If $x \in V$, then $\mathfrak{G}_\Omega(x, y) < 0$; if $x \notin V$, then $\mathfrak{G}_\Omega(x, y) = 0$.
   - (ii) If $n \ge 3$, then $\mathfrak{v}(x - y) \le \mathfrak{G}_\Omega(x, y)$.
   - (iii) If $n = 2$, then $\frac{1}{2\pi}\ln\frac{\lVert x - y \rVert}{\operatorname{diam}\Omega} \le \mathfrak{G}_\Omega(x, y)$.
3. (Continuity in the pole) The function $\overline{\Omega} \times \Omega \to \mathbb{R}$ with value $w_y(x)$ at $(x, y)$ is continuous.
4. (Monotonicity in the domain) If $\Omega'$ also satisfies the assumptions made on $\Omega$ and $\Omega \subseteq \Omega'$, then $\mathfrak{G}_{\Omega'}(x, y) \le \mathfrak{G}_\Omega(x, y)$ for $x \in \overline{\Omega}$, $x \ne y$.
5. (Relation to earlier ones)
   - (i) If $n = 2$ and $\Omega = B(0, 1)$, then $\mathfrak{G}_\Omega$ equals the function $\mathfrak{G}$ of the entry on the Green's function of a disc.
   - (ii) Let $n = 1$. The connected component of $\Omega$ containing $y$ is an open interval $(a, b)$; for $x \in [a, b]$ we have $\mathfrak{G}_\Omega(x, y) = -\frac{(\min(x, y) - a)(b - \max(x, y))}{b - a}$, and the value is $0$ at the remaining $x$. Here the value at $x = y$ is also defined by this formula. In particular, for $\Omega = (0, L)$ it is $-\min(x, y)(L - \max(x, y))/L$.
6. (Continuous boundary values) If $g : \partial\Omega \to \mathbb{R}$ is continuous, there is exactly one function that is continuous on $\overline{\Omega}$, harmonic in $\Omega$, and equal to $g$ on $\partial\Omega$.
7. (Interior of the closure) $\overline{\Omega}$ is compact, its interior is $\Omega$, and its boundary is $\partial\Omega$. Hence the maximum principle on a compact set can be used with $K = \overline{\Omega}$ and $O = \Omega$.

The sign is chosen for $\operatorname{lap} u = f$. In texts using $-\operatorname{lap} u = f$ the Green's function has the opposite sign.
:::

## 직관

벽을 접지한 방 안의 한 점 $y$에 전하를 놓았다고 합시다. 벽이 없을 때의 퍼텐셜이 기본해 $\mathfrak{v}(x - y)$입니다. 접지한 벽에서는 퍼텐셜이 $0$이어야 하므로 벽에 반대 부호의 전하가 모입니다. 그 전하가 방 안에 만드는 퍼텐셜은 방 안에 전하가 없으니 조화함수이고, 벽에서는 $\mathfrak{v}(x - y)$를 꼭 지워야 합니다. 그것이 $-w_y$입니다.

그래서 그린 함수를 구하는 일은 경계값이 $\mathfrak{v}(\cdot - y)$인 조화함수 하나를 구하는 일과 같습니다. 이 함수를 식으로 적을 수 있는 영역은 많지 않지만, 식이 없어도 부호와 크기는 최대 원리에서 나옵니다. 영역이 커지면 벽이 멀어져 퍼텐셜을 덜 지우므로 그린 함수는 더 작아집니다.

바깥 공 조건은 두 곳에 쓰입니다. 하나는 $w_y$가 경계값을 실제로 가지게 하는 존재 정리이고, 하나는 $\overline{\Omega}$의 내부가 $\Omega$보다 커지지 않는다는 (7)입니다.

## 증명

:::idea
$w_y$의 경계값 $\mathfrak{v}(x - y)$는 $x = y$에서 터지지만 경계 가까이에서는 매끄럽습니다. 극 근처를 깎아 낸 매끄러운 함수를 경계값으로 삼으면 이미 있는 존재 정리가 바로 쓰입니다. 나머지는 모두 최대 원리입니다. (6)은 경계값을 다항식으로 고르게 어림해 얻은 해의 열의 극한입니다.
:::

:::hint
(2)에서 극 근처의 작은 공을 떼어 내고 최대 원리를 써 보십시오. 공의 표면에서 $\mathfrak{G}_\Omega$의 부호는 무엇입니까?
:::

:::hint
(6)에서 다항식을 고를 때 선택을 쓰지 않으려면, 계수의 분모와 분자의 크기를 제한한 유한집합을 차례로 살피면 됩니다.
:::

:::proof
**(7).** $\overline{\Omega}$는 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 콤팩트이다. $p \in \partial\Omega$라 하자. 바깥 공 조건에 의해 $\lVert p - z \rVert = R$이고 $B(z, R) \cap \Omega = \emptyset$인 $z$와 $R > 0$이 있다. $p$를 포함하는 열린집합 $N$은 $p$에서 $z$로 가는 선분 위의 $p$에 가까운 점을 포함하므로 $N \cap B(z, R)$는 공집합이 아닌 열린집합이고 $\Omega$와 만나지 않는다. 따라서 $\overline{\Omega}$와도 만나지 않고, $N \subseteq \overline{\Omega}$일 수 없다. 곧 $p$는 $\overline{\Omega}$의 내부에 들지 않는다. $\Omega$는 열려 있으므로 $\overline{\Omega}$의 내부는 $\Omega$이고, 경계는 $\overline{\Omega} - \Omega = \partial\Omega$이다.

**(1).** 유일성은 (7)과 콤팩트 집합의 최대 원리의 (4)에서 나온다. 존재를 보이자. $C(y, 2r) \subseteq \Omega$인 $r > 0$을 잡고, $\beta$를 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)의 $C(y, r)$와 $B(y, 2r)$의 범프 함수라 하자. $x \ne y$에서 $(1 - \beta(x))\mathfrak{v}(x - y)$, $x = y$에서 $0$인 함수를 $g$라 하자. $g$는 $B(y, r)$에서 $0$이고 $\mathfrak{v}$는 원점 밖에서 매끄러우므로 $g$는 $\mathbb{R}^n$에서 [[smooth-map-on-a-subset|매끄럽다]]. $\partial\Omega$의 점은 $B(y, 2r)$ 밖에 있으므로 거기서 $g(x) = \mathfrak{v}(x - y)$이다. [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (2)의 (다)를 $f_0 = 0$과 이 $g$에 쓰면 $w_y$를 얻는다.

**(2).** $n \ge 2$이고 $h(x) = \mathfrak{G}_\Omega(x, y)$라 하자. $h$는 $\overline{\Omega} - \{y\}$에서 연속이고 $\Omega - \{y\}$에서 조화이며 $\partial\Omega$에서 $0$이다. $w_y$는 콤팩트 집합 위의 연속함수라 유계이고 $x \to y$일 때 $\mathfrak{v}(x - y) \to -\infty$이므로, $C(y, r_0) \subseteq \Omega$이고 $0 < \lVert x - y \rVert \le r_0$이면 $h(x) < 0$인 $r_0 > 0$이 있다.

$0 < r \le r_0$에서 $K = \overline{\Omega} - B(y, r)$는 공집합이 아닌 콤팩트 집합이다. 중심이 $y$이고 반지름이 $r$인 구면의 점은 $K$의 내부에 들지 않으므로, (7)에 의해 $K$의 내부는 $\Omega - C(y, r)$이고 경계는 $\partial\Omega$와 그 구면의 합집합이다. 경계에서 $h \le 0$이므로 최대 원리의 (3)에 의해 $K$에서 $h \le 0$이다. $0 < \lVert x - y \rVert < r_0$인 곳에서도 $h < 0$이므로 (i)의 첫 부등식을 얻는다.

$V$와 $\Omega - V$는 열린집합이다. 실제로 $\Omega$의 점 $x$에서 $B(x, s) \subseteq \Omega$이면 [[convex-set|볼록집합]]의 (3)과 (5)에 의해 $B(x, s)$는 연결이므로, 연결 성분의 (2)에 의해 $x$를 포함하는 연결 성분에 통째로 들어간다.

$Z = \{x \in V - \{y\} : h(x) = 0\}$이라 하자. $x \in Z$이고 $B(x, s) \subseteq V - \{y\}$이면 $h$는 연결 열린집합 $B(x, s)$ 위의 조화함수로서 $x$에서 최댓값 $0$을 가지므로, [[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]의 (4)에 의해 $B(x, s)$에서 상수 $0$이다. 따라서 $Z$는 열린집합이다. $V - Z$는 $y$의 둘레와 $h < 0$인 점들로 이루어지고 $h$가 연속이므로 역시 열린집합이고, $y \in V - Z$이다. $V$는 연결이므로 $Z = \emptyset$이다. 곧 $V - \{y\}$에서 $h < 0$이다.

$V' = \Omega - V$가 공집합이 아니라 하고 $K' = \overline{V'}$이라 하자. $V$가 열린집합이므로 $K' \cap \Omega = V'$이고, 따라서 $K' - V' \subseteq \partial\Omega$이다. (7)에 의해 $\partial\Omega$의 점은 $\overline{\Omega}$의 내부에 들지 않으므로 $K'$의 내부에도 들지 않는다. 따라서 $K'$의 내부는 $V'$이고 경계는 $\partial\Omega$에 포함된다. $h$는 $K'$에서 연속이고 $V'$에서 조화이며 경계에서 $0$이므로 최대 원리의 (3)에 의해 $V'$에서 $h = 0$이다. 이로써 (i)이 끝난다.

$n \ge 3$이면 $\mathfrak{v} < 0$이므로 $\partial\Omega$에서 $w_y < 0$이고, 최대 원리의 (3)에 의해 $\overline{\Omega}$에서 $w_y \le 0$이다. 이것이 (ii)이다. $n = 2$라 하자. $x \in \partial\Omega$이면 지름의 (6)에 의해 $\lVert x - y \rVert \le \operatorname{diam}\overline{\Omega} = \operatorname{diam}\Omega$이므로 $w_y(x) \le \frac{1}{2\pi}\ln\operatorname{diam}\Omega$이고, 최대 원리에 의해 이 부등식은 $\overline{\Omega}$에서 성립한다. 이것이 (iii)이다.

**(3).** $y \in \Omega$이고 $C(y, 2s) \subseteq \Omega$라 하자. $\lVert z - y \rVert \le s$이고 $p \in \partial\Omega$이면, $p - y$와 $p - z$를 잇는 선분의 점의 노름은 $s$ 이상이다. $n \ge 1$인 모든 경우에 $\lVert \operatorname{grad}\mathfrak{v}(\xi) \rVert = 1/(n\kappa_n\lVert \xi \rVert^{n-1})$이므로(기본해의 (1)), [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)에 의해
$$
\begin{aligned}
&|\mathfrak{v}(p - y) - \mathfrak{v}(p - z)| \\
&\quad \le \frac{\lVert y - z \rVert}{n\kappa_ns^{n-1}}
\end{aligned}
$$
이다. 최대 원리의 (4)에 의해 $\overline{\Omega}$의 모든 점 $x$에서 $|w_y(x) - w_z(x)|$도 오른쪽 이하이다. $x_0 \in \overline{\Omega}$이면
$$
\begin{aligned}
&|w_z(x) - w_y(x_0)| \\
&\quad \le |w_z(x) - w_y(x)| \\
&\qquad + |w_y(x) - w_y(x_0)|
\end{aligned}
$$
이고, $(x, z) \to (x_0, y)$일 때 오른쪽은 $0$으로 간다.

**(5).** (i) $h(x) = \mathfrak{G}_\Omega(x, y)$는 단위원에서 $0$이고 $\frac{1}{2\pi}\ln\lVert x - y \rVert$와 $-w_y$의 합이므로, 원판의 그린 함수의 (5)에 의해 $h(x) = \mathfrak{G}(y, x)$이다. 그 항목의 (2)에 의해 이것은 $\mathfrak{G}(x, y)$이다.

(ii) $\mathbb{R}$의 연결 부분집합은 볼록하므로(볼록집합의 (4)) 연결 성분은 구간이고, (2)에서 본 것처럼 열린집합이므로 유계인 열린구간 $(a, b)$이다. $a$와 $b$는 $\Omega$의 점일 수 없으므로 $\partial\Omega$의 점이다. 진술의 식으로 정한 $\overline{\Omega}$ 위의 함수를 $H$라 하고 $w(x) = \frac{1}{2}|x - y| - H(x)$라 하자. $[a, b]$에서 $H$의 기울기는 $y$의 왼쪽에서 $-(b - y)/(b - a)$, 오른쪽에서 $(y - a)/(b - a)$이고, 오른쪽 것에서 왼쪽 것을 빼면 $1$이다. $\frac{1}{2}|x - y|$의 기울기도 $-\frac{1}{2}$에서 $\frac{1}{2}$로 $1$만큼 뛰므로 $w$는 $[a, b]$에서 일차함수이다. $(a, b)$ 밖에서는 $w(x) = \frac{1}{2}|x - y|$이고 이것은 $y$의 양쪽에서 일차함수이다. 따라서 $w$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화이며, $H$가 $\partial\Omega$에서 $0$이므로 $\partial\Omega$에서 $\mathfrak{v}(x - y)$와 같다. (1)의 유일성에 의해 $w = w_y$이다.

**(4).** $u(x) = \mathfrak{G}_{\Omega'}(x, y) - \mathfrak{G}_\Omega(x, y)$는 두 영역의 $w_y$의 차이므로, $\overline{\Omega}$에서 연속이고 $\Omega$에서 조화인 함수로 넓혀진다. $\partial\Omega$에서는 $u(x) = \mathfrak{G}_{\Omega'}(x, y)$이고, $x$는 $\Omega'$이나 $\partial\Omega'$의 점이므로 이 값은 (2)($n \ge 2$)와 (5)의 (ii)($n = 1$)에 의해 $0$ 이하이다. 최대 원리의 (3)에 의해 $\overline{\Omega}$에서 $u \le 0$이다.

**(6).** 유일성은 (1)과 같다. 존재를 보이자. 자연수 $m$에 대하여, 차수가 $m$ 이하이고 모든 계수가 분자의 절댓값과 분모가 $m$ 이하인 분수로 쓰이는 $n$변수 다항식은 유한 개이다. 그것들을 계수의 사전식 순서로 늘어놓는다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)에 의해 실수 계수 다항식은 콤팩트 집합 $\partial\Omega$ 위의 연속함수 전체에서 조밀하고, 계수를 유리수로 조금 바꾸면 $\partial\Omega$ 위의 값은 고르게 조금 바뀐다. 따라서 자연수 $k$마다 $\partial\Omega$에서 $|P - g| \le 1/k$인 위와 같은 $P$가 있다. 그런 $P$가 나오는 가장 작은 $m$을 잡고 그 목록에서 처음 나오는 것을 $P_k$라 하자.

푸아송 방정식의 고전적 해의 존재의 (2)의 (다)에 의해 경계값이 $P_k$인 조화함수 $h_k : \overline{\Omega} \to \mathbb{R}$가 하나 있다. 최대 원리의 (4)에 의해 $\overline{\Omega}$에서 $|h_k - h_l| \le 1/k + 1/l$이므로 [[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (4)에 의해 $(h_k)$는 어떤 $h$로 고르게 수렴한다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $h$는 연속이고, $\partial\Omega$에서 $h = g$이다.

$\Omega$를 포함하는 닫힌 상자 $Q$를 잡으면 $\Omega$에서 연속이고 유계인 함수는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (i)에 의해 제곱적분가능하고, $\lVert h_k - h \rVert_\Omega^2 \le (\max_{\overline{\Omega}}|h_k - h|)^2\operatorname{vol}(Q)$이다. 따라서 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]에서 $J_\Omega h_k$는 $J_\Omega h$로 수렴한다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (3)에 의해 $J_\Omega h = J_\Omega\tilde{h}$인 $\Omega$ 위의 조화함수 $\tilde{h}$가 있고, $h$와 $\tilde{h}$는 연속이므로 제곱적분가능한 함수의 항목의 (2)에 의해 $\Omega$에서 $h = \tilde{h}$이다.
:::

## 예시와 반례

:::example[정육면체의 그린 함수를 식 없이 어림하기]
$n = 3$이고 $\Omega = (-1, 1)^3$, $y = 0$이라 합시다. $\Omega$는 볼록하므로 바깥 공 조건을 만족합니다. 중심이 $0$이고 반지름이 $R$인 공에서는 경계값 $\mathfrak{v}(x) = -1/(4\pi R)$이 상수이므로 $w_0$도 이 상수이고, 그린 함수는
$$
-\frac{1}{4\pi}\Bigl(\frac{1}{\lVert x \rVert} - \frac{1}{R}\Bigr)
$$
입니다. $B(0, 1) \subseteq \Omega \subseteq B(0, \sqrt{3})$이므로 (4)를 두 번 쓰면, $\lVert x \rVert = \frac{1}{2}$인 점에서
$$
\begin{aligned}
&-\frac{1}{4\pi}\Bigl(2 - \frac{1}{\sqrt{3}}\Bigr) \le \mathfrak{G}_\Omega(x, 0) \\
&\qquad \le -\frac{1}{4\pi}
\end{aligned}
$$
입니다. 수로는 $-0.1133$과 $-0.0795$ 사이입니다.
:::

:::example[떨어져 있는 두 공]
$\Omega = B(0, 1) \cup B(3e_1, 1)$이고 $n \ge 2$라 합시다. $y \in B(0, 1)$이면 $x \in B(3e_1, 1)$에서 $\mathfrak{G}_\Omega(x, y) = 0$입니다. 한쪽 방의 전하는 접지한 벽을 넘어 다른 방에 영향을 주지 못합니다. 이때 $B(3e_1, 1)$에서 $w_y(x) = \mathfrak{v}(x - y)$입니다.
:::

:::counterexample[한 점을 뺀 공]
$n \ge 2$이고 $\Omega = B(0, 1) - \{0\}$이라 합시다. 경계는 단위구면과 점 $0$이고, $0$에서는 바깥 공 조건이 성립하지 않습니다. 이때 정의에 쓴 $w_y$가 없습니다.

$w$가 그런 함수라 합시다. $h$를 $B(0, 1)$에서 조화이고 단위구면에서 $\mathfrak{v}(\cdot - y)$와 같으며 $C(0, 1)$에서 연속인 함수라 하고 $D = w - h$라 하면, $D$는 단위구면에서 $0$이고 $C(0, 1)$에서 연속입니다. $|D| \le M$이라 합시다. $\varepsilon > 0$이면 $-\varepsilon(\mathfrak{v}(x) - \mathfrak{v}(e_1))$은 $0$ 밖에서 조화이고 단위구면에서 $0$이며 $x \to 0$일 때 $\infty$로 갑니다. 그러므로 충분히 작은 $\delta$에서 $\delta \le \lVert x \rVert \le 1$에 최대 원리를 쓰면 거기서
$$
|D(x)| \le -\varepsilon(\mathfrak{v}(x) - \mathfrak{v}(e_1))
$$
입니다. $\varepsilon$은 아무 양수이므로 $0$ 밖에서 $D = 0$이고, $D$가 연속이므로 $D(0) = 0$입니다. 그러면 $w(0) = h(0) = \mathfrak{v}(-y) - \mathfrak{G}_{B(0,1)}(0, y)$인데 (2)에 의해 $\mathfrak{G}_{B(0, 1)}(0, y) < 0$이므로 $w(0) \ne \mathfrak{v}(0 - y)$입니다. 한 점에 접지한 바늘은 퍼텐셜을 붙잡지 못합니다.
:::

:::remark[그린 함수라는 이름]
[[green-function-of-a-disc|원판의 그린 함수]]와 이 항목의 그린 함수는 같은 부호를 씁니다. 구간 위의 상미분방정식에 대한 그린 함수를 $-u'' + qu = f$에 맞추어 정하면 $q = 0$일 때 여기의 (5)의 (ii)와 부호가 반대입니다.
:::

## 확인 질문

:::check[$n = 3$일 때, 영역을 두 배로 늘인 $2\Omega = \{2x : x \in \Omega\}$의 그린 함수는 $\mathfrak{G}_\Omega$로 어떻게 적습니까?]
$\mathfrak{G}_{2\Omega}(2x, 2y) = \frac{1}{2}\mathfrak{G}_\Omega(x, y)$입니다. $\mathfrak{v}(2x - 2y) = \frac{1}{2}\mathfrak{v}(x - y)$이고, $x$에서의 값이 $\frac{1}{2}w_y(x/2)$인 함수는 $2\Omega$에서 조화이며 경계값이 $\mathfrak{v}(\cdot - 2y)$이므로 유일성에 의해 $2\Omega$의 것입니다.
:::

:::check[$\mathfrak{G}_\Omega(\cdot, y)$는 극 밖에서 조화이고 경계에서 $0$입니다. 최대 원리로 이 함수가 $0$이라고 결론지을 수 없는 까닭은 무엇입니까?]
최대 원리는 $\overline{\Omega}$ 전체에서 연속이고 $\Omega$ 전체에서 조화인 함수에 쓰는 것인데, 이 함수는 극 $y$에서 그렇지 않습니다. $n \ge 2$이면 $y$에서 $-\infty$로 가고, $n = 1$이면 연속이지만 기울기가 $1$만큼 뜁니다.
:::
