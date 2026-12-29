---
title: 펜셸–모로 정리
title_en: The Fenchel–Moreau Theorem
aliases: [펜셸 모로 정리, 이중 켤레함수, 이중 켤레 정리, Fenchel-Moreau theorem, biconjugate, biconjugate theorem]
kind: theorem
field: optimization
msc: ["90C25", "26B25", "49N15"]
level: undergrad
summary: 켤레를 두 번 취하면 원래 함수 아래에 있는 닫힌 볼록함수 가운데 가장 큰 것이 된다. 원래 함수가 닫힌 볼록함수이면 정의역까지 그대로 돌아오고, 따라서 닫힌 볼록함수는 켤레함수로 정해진다.
requires: [standard-inner-product, euclidean-metric-on-rn, upper-bound-and-supremum, epigraph-and-closed-convex-function, convex-conjugate, minimizers-of-closed-convex-functions, rn-identifications-and-concatenation, separation-of-a-point-and-a-closed-convex-set, convex-function]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "7.1 Fenchel duality, Lemma 7.5 와 증명 p.62, Lemma 7.6 p.62 와 증명 p.63, 증명 다음의 Remark p.64"
    checked: original
    note: "Lemma 7.5 는 (1)의 (ii)의 부등식이고 Lemma 7.6 은 닫힌 볼록함수에서 켤레를 두 번 취하면 원래 함수라는 것이다. 출처는 +∞ 를 값으로 허락하므로 정의역이 같다는 것이 함수의 등식에 들어 있다. (2)의 증명은 점과 에피그래프를 분리하고, 분리하는 초평면이 똑바로 선 경우에 켤레함수의 정의역의 점 하나를 더해 기울이는 출처의 길을 따른다. 출처는 마지막 성분의 부호를 정할 때 분리하려는 점의 첫 성분 x₀ 을 넣는데, 이것은 x₀ 이 정의역의 점일 때의 논법이다. 이 항목은 x₀ 대신 정의역의 점을 넣어 두 경우를 함께 다룬다. Remark 는 (3)을 증명 없이, 함수 아래에 있는 닫힌 볼록함수들의 상한이라는 꼴로 적는다."
  - ref: chewi-lectures-on-optimization
    loc: "9.2 Duality correspondences, Theorem 9.7 과 증명, 그 다음 문단 p.73"
    checked: original
    note: "Theorem 9.7 이 (1)의 (ii)의 부등식과 (2)이다. 출처의 증명은 정의역의 내부의 점에서 부분기울기를 쓰고 나머지 점은 다른 책에 미룬다. 다음 문단은 켤레를 두 번 취한 것이 원래 함수보다 작은 볼록이고 아래로 반연속인 함수 가운데 가장 크다는 것과, 값의 하한이 같다는 것, 최소점에서 두 함수의 값이 같다는 것을 적는다. (3)과 (5)가 이것이다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5"
    checked: original
    note: "정리의 이름과 진술을 적는다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 위로 유계, 상한, 하한은 [[upper-bound-and-supremum|상한과 하한]]의 것이고, 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 것이며, $K^{\star}$와 $f^{\star}$는 [[convex-conjugate|켤레함수]]의 것이다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 집합이고 $f : K \to \mathbb{R}$는 함수이며 $K^{\star} \ne \emptyset$이라 하자. $K$나 $f$가 볼록이라고 가정하지 않는다.

**이중 켤레함수.** 켤레함수 $f^{\star} : K^{\star} \to \mathbb{R}$에 같은 정의를 다시 쓴 집합을 $K^{\star\star} = (K^{\star})^{\star}$로 쓴다. 곧 $K^{\star\star}$는 $\{\langle z, x \rangle - f^{\star}(z) : z \in K^{\star}\}$가 위로 유계인 $x \in \mathbb{R}^n$ 전체의 집합이다. 아래 (1)의 (i)에 의해 $K^{\star\star} \ne \emptyset$이므로 $f^{\star}$의 켤레함수가 있다. 이것을 $f^{\star\star} : K^{\star\star} \to \mathbb{R}$로 쓰고 $f$의 **이중 켤레함수**(biconjugate)라 한다. $x \in K^{\star\star}$에서
$$
\begin{aligned}
&f^{\star\star}(x) \\
&\quad = \sup\,\{\langle z, x \rangle - f^{\star}(z) : z \in K^{\star}\}
\end{aligned}
$$
이다.

다음이 성립한다.

1. (원래 함수 아래에 있다)
   - (i) $K \subseteq K^{\star\star}$이다.
   - (ii) $f^{\star\star}$는 닫힌 볼록함수이고, 모든 $x \in K$에서 $f^{\star\star}(x) \le f(x)$이다.
2. (펜셸–모로 정리, Fenchel–Moreau theorem)
   - (i) $f$가 닫힌 볼록함수이면 $K^{\star\star} = K$이고 $f^{\star\star} = f$이다. 이때 $K^{\star} \ne \emptyset$은 켤레함수의 (6)의 (i)에 의해 저절로 성립한다.
   - (ii) 거꾸로 $K^{\star\star} = K$이고 $f^{\star\star} = f$이면 $f$는 닫힌 볼록함수이다.
   - (iii) (아핀 함수로 가르기) $f$가 닫힌 볼록함수이고 $x_0 \in \mathbb{R}^n$이며 $\alpha$가 실수라 하자. $x_0 \notin K$이거나 $\alpha < f(x_0)$이면, $\alpha < \langle z, x_0 \rangle - \beta$이고 모든 $x \in K$에서 $\langle z, x \rangle - \beta \le f(x)$인 $z \in \mathbb{R}^n$과 실수 $\beta$가 있다.
3. (아래에 있는 닫힌 볼록함수 가운데 가장 크다) $D \subseteq \mathbb{R}^n$이고 $g : D \to \mathbb{R}$가 닫힌 볼록함수이며 $K \subseteq D$이고 모든 $x \in K$에서 $g(x) \le f(x)$라 하자. 그러면 $K^{\star\star} \subseteq D$이고 모든 $x \in K^{\star\star}$에서 $g(x) \le f^{\star\star}(x)$이다.
4. (켤레함수가 정하는 것)
   - (i) $(K^{\star\star})^{\star} = K^{\star}$이고 $(f^{\star\star})^{\star} = f^{\star}$이다.
   - (ii) $f : K \to \mathbb{R}$와 $g : D \to \mathbb{R}$가 닫힌 볼록함수이고 $K^{\star} = D^{\star}$, $f^{\star} = g^{\star}$이면 $K = D$이고 $f = g$이다.
5. (값의 하한) $f$의 값의 집합이 아래로 유계인 것은 정확히 $f^{\star\star}$의 값의 집합이 아래로 유계일 때이고, 이때 두 집합의 하한은 같다. $p$가 $f$의 [[minimizers-of-closed-convex-functions|최소점]]이면 $p$는 $f^{\star\star}$의 최소점이고 $f^{\star\star}(p) = f(p)$이다.
6. ($f^{\star\star}$와 $f$가 다른 예) $\mathbb{R}$의 부분집합에서 정의된 다음 세 함수는 켤레함수의 정의역이 모두 $\mathbb{R}$이고 $z$에서의 값이 모두 $\max\{0, z\}$이다. 이중 켤레함수는 모두 $[0, 1]$에서 값이 $0$인 함수이다.
   - (i) $[0, 1]$에서 $f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = 0$인 함수.
   - (ii) 열린구간 $(0, 1)$에서 값이 $0$인 함수.
   - (iii) $\{0, 1\}$에서 값이 $0$인 함수.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. Boundedness above, suprema and infima, closed convex functions, and $K^{\star}$ and $f^{\star}$ are those defined earlier. Let $K \subseteq \mathbb{R}^n$ be a nonempty set, $f : K \to \mathbb{R}$ a function, and suppose $K^{\star} \ne \emptyset$. Neither $K$ nor $f$ is assumed to be convex.

**Biconjugate.** Write $K^{\star\star} = (K^{\star})^{\star}$ for the set obtained by applying the same definition to the conjugate $f^{\star} : K^{\star} \to \mathbb{R}$. That is, $K^{\star\star}$ is the set of all $x \in \mathbb{R}^n$ for which $\{\langle z, x \rangle - f^{\star}(z) : z \in K^{\star}\}$ is bounded above. By (1)(i) below $K^{\star\star} \ne \emptyset$, so $f^{\star}$ has a conjugate. It is written $f^{\star\star} : K^{\star\star} \to \mathbb{R}$ and called the **biconjugate** of $f$. For $x \in K^{\star\star}$,
$$
\begin{aligned}
&f^{\star\star}(x) \\
&\quad = \sup\,\{\langle z, x \rangle - f^{\star}(z) : z \in K^{\star}\} .
\end{aligned}
$$

The following hold.

1. (It lies below the original function)
   - (i) $K \subseteq K^{\star\star}$.
   - (ii) $f^{\star\star}$ is a closed convex function, and $f^{\star\star}(x) \le f(x)$ for all $x \in K$.
2. (Fenchel–Moreau theorem)
   - (i) If $f$ is a closed convex function, then $K^{\star\star} = K$ and $f^{\star\star} = f$. In this case $K^{\star} \ne \emptyset$ holds automatically, by (6)(i) of the entry on conjugates.
   - (ii) Conversely, if $K^{\star\star} = K$ and $f^{\star\star} = f$, then $f$ is a closed convex function.
   - (iii) (Separation by affine functions) Let $f$ be a closed convex function, $x_0 \in \mathbb{R}^n$ and $\alpha$ a real number. If $x_0 \notin K$ or $\alpha < f(x_0)$, then there are $z \in \mathbb{R}^n$ and a real number $\beta$ such that $\alpha < \langle z, x_0 \rangle - \beta$ and $\langle z, x \rangle - \beta \le f(x)$ for all $x \in K$.
3. (The largest closed convex function below) Let $D \subseteq \mathbb{R}^n$, let $g : D \to \mathbb{R}$ be a closed convex function, and suppose that $K \subseteq D$ and $g(x) \le f(x)$ for all $x \in K$. Then $K^{\star\star} \subseteq D$ and $g(x) \le f^{\star\star}(x)$ for all $x \in K^{\star\star}$.
4. (What the conjugate determines)
   - (i) $(K^{\star\star})^{\star} = K^{\star}$ and $(f^{\star\star})^{\star} = f^{\star}$.
   - (ii) If $f : K \to \mathbb{R}$ and $g : D \to \mathbb{R}$ are closed convex functions with $K^{\star} = D^{\star}$ and $f^{\star} = g^{\star}$, then $K = D$ and $f = g$.
5. (Infimum of the values) The set of values of $f$ is bounded below if and only if the set of values of $f^{\star\star}$ is bounded below, and then the two sets have the same infimum. If $p$ is a minimizer of $f$, then $p$ is a minimizer of $f^{\star\star}$ and $f^{\star\star}(p) = f(p)$.
6. (Examples where $f^{\star\star}$ differs from $f$) For each of the following three functions defined on subsets of $\mathbb{R}$, the domain of the conjugate is $\mathbb{R}$ and its value at $z$ is $\max\{0, z\}$. The biconjugate of each is the function with value $0$ on $[0, 1]$.
   - (i) The function on $[0, 1]$ with $f(0) = 1$ and $f(x) = 0$ for $0 < x \le 1$.
   - (ii) The function with value $0$ on the open interval $(0, 1)$.
   - (iii) The function with value $0$ on $\{0, 1\}$.
:::

## 직관

켤레함수 $f^{\star}$는 기울기마다 그래프 아래에 놓을 수 있는 가장 높은 판을 적어 둔 장부입니다. $f^{\star\star}$는 그 장부만 보고 그래프를 다시 그린 것입니다. 점 $x$마다 장부에 적힌 판들이 $x$ 위에서 이르는 높이의 상한을 찍으면 됩니다. 판은 모두 그래프 아래에 있으므로 다시 그린 그래프가 원래 그래프보다 높을 수는 없습니다.

원래 그래프에 두 낮은 곳 사이가 솟은 데나 정의역의 끝에서 혼자 위로 튄 점이 있으면, 아래에서 올라오는 평평한 판은 거기까지 닿지 못합니다. 그래서 다시 그린 그래프는 판들의 상한으로 그릴 수 있는 모양, 곧 닫힌 볼록함수가 됩니다. (3)은 그 과정에서 필요 이상으로 낮아지지 않는다고 말합니다. 닫힌 볼록함수를 원래 그래프 아래에 어떻게 놓아도 다시 그린 그래프를 넘지 못합니다. 물건을 고무막으로 아래에서 팽팽하게 감싸는 것과 비슷합니다. 막은 물건의 오목한 틈을 메우며 지나가고, 물건이 이미 볼록하고 가장자리까지 닫혀 있으면 물건에 꼭 붙습니다.

(2)의 증명에서 조심할 곳은 정의역의 바깥입니다. 볼록집합 밖의 점을 가르는 판은 똑바로 서 버릴 수 있고, 똑바로 선 판은 기울기가 없어서 장부에 적히지 않습니다. 이때는 장부에 이미 있는 판 하나를 가져와 똑바로 선 판 쪽으로 점점 더 가파르게 기울입니다. 판은 계속 그래프 아래에 있지만 정의역 밖의 점 위에서는 높이가 끝없이 올라갑니다. 그래서 그 점은 $K^{\star\star}$에 들지 않습니다.

## 증명

:::idea
$f$가 닫힌 볼록함수이면 에피그래프는 닫힌 볼록집합이므로, 에피그래프에 들지 않는 점 $x_0 \frown \alpha e_1$을 초평면으로 가를 수 있다. 초평면이 똑바로 서 있지 않으면 그것이 바로 원하는 아핀 함수이다. 똑바로 서 있으면 $K^{\star}$의 점 하나에 그 초평면의 벡터를 크게 곱해 더한다. (3)과 (4)는 켤레를 취하면 순서가 뒤집힌다는 것과 (2)에서 나온다.
:::

:::hint
$x_0 \frown \alpha e_1$과 $\operatorname{epi} f$를 가르는 벡터를 $a \frown (-\gamma)e_1$로 쓰자. 정의역의 점 하나를 정하고 마지막 성분을 크게 하면 $\gamma$의 부호를 알 수 있다.
:::

:::hint
$\gamma = 0$이면 $a$는 $x_0$과 $K$를 가른다. $z_0 \in K^{\star}$이면 모든 $s \ge 0$에서 $z_0 + sa \in K^{\star}$이다. $\langle z_0 + sa, x_0 \rangle - f^{\star}(z_0 + sa)$는 $s$가 커지면 어떻게 되는가?
:::

:::hint
(3)은 켤레함수의 (4)를 두 번 쓴다. 처음에는 $g$와 $f$에, 다음에는 $f^{\star}$와 $g^{\star}$에 쓴다.
:::

:::proof
"이어 붙이기 (4)"는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)이다.

**(1).** $x \in K$라 하자. 펜셸 부등식(켤레함수의 (3))에 의해 모든 $z \in K^{\star}$에서 $\langle z, x \rangle - f^{\star}(z) \le f(x)$이다. $f^{\star}$에 켤레함수의 (1)의 (i)을 쓰면 $x \in K^{\star\star}$이고 $f^{\star\star}(x) \le f(x)$이다. $K \ne \emptyset$이므로 $K^{\star\star} \ne \emptyset$이고, 켤레함수의 (2)를 $f^{\star}$에 쓰면 $f^{\star\star}$는 닫힌 볼록함수이다.

**(2)의 (iii).** $x_0 \notin K$이거나 $\alpha < f(x_0)$이므로 $P = x_0 \frown \alpha e_1$은 $\operatorname{epi} f$에 들지 않는다(이어 붙이기 (4)의 (i)). $\operatorname{epi} f$는 공집합이 아닌 닫힌 볼록집합이다(닫힌 볼록함수의 (1)). [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (1)과 이어 붙이기 (4)의 (i), (iii)에 의해, $a \in \mathbb{R}^n$과 실수 $\gamma$, $\delta$가 있어 $x \in K$이고 $t \ge f(x)$인 모든 $x$, $t$에서
$$
\begin{aligned}
\langle a, x \rangle - \gamma t &\le \delta \\
&< \langle a, x_0 \rangle - \gamma\alpha
\end{aligned}
$$
이다. $x_1 \in K$를 하나 정하고 $t = f(x_1) + s$로 두면 모든 $s \ge 0$에서 $-\gamma s \le \delta - \langle a, x_1 \rangle + \gamma f(x_1)$이다. $\gamma < 0$이면 왼쪽이 위로 유계가 아니므로 $\gamma \ge 0$이다.

$\gamma > 0$이면 $z = \gamma^{-1}a$, $\beta = \gamma^{-1}\delta$로 둔다. 첫 부등식에 $t = f(x)$를 넣고 $\gamma$로 나누면 모든 $x \in K$에서 $\langle z, x \rangle - \beta \le f(x)$이고, 둘째 부등식을 $\gamma$로 나누면 $\alpha < \langle z, x_0 \rangle - \beta$이다.

$\gamma = 0$이면 모든 $x \in K$에서 $\langle a, x \rangle \le \delta$이고 $\delta < \langle a, x_0 \rangle$이다. $K^{\star} \ne \emptyset$이므로 $z_0 \in K^{\star}$를 하나 잡고, 실수 $s \ge 0$에 대하여 $z = z_0 + sa$, $\beta = f^{\star}(z_0) + s\delta$로 둔다. 펜셸 부등식에 의해 모든 $x \in K$에서
$$
\begin{aligned}
&\langle z, x \rangle - \beta \\
&\quad = \langle z_0, x \rangle - f^{\star}(z_0) \\
&\qquad + s(\langle a, x \rangle - \delta) \\
&\quad \le f(x)
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\langle z, x_0 \rangle - \beta \\
&\quad = \langle z_0, x_0 \rangle - f^{\star}(z_0) \\
&\qquad + s(\langle a, x_0 \rangle - \delta)
\end{aligned}
$$
이고 $\langle a, x_0 \rangle - \delta > 0$이므로, $s$를 충분히 크게 잡으면 이 값은 $\alpha$보다 크다.

**(2)의 (i).** $x_0 \in \mathbb{R}^n$이고 $\alpha$가 실수이며 $x_0 \notin K$이거나 $\alpha < f(x_0)$이면, (iii)의 $z$와 $\beta$에 대하여 켤레함수의 (1)의 (i)에 의해 $z \in K^{\star}$이고 $f^{\star}(z) \le \beta$이다. 따라서
$$
\alpha < \langle z, x_0 \rangle - f^{\star}(z)
$$
인 $z \in K^{\star}$가 있다. $x_0 \notin K$이면 이것이 모든 실수 $\alpha$에서 성립하므로 $\{\langle z, x_0 \rangle - f^{\star}(z) : z \in K^{\star}\}$는 위로 유계가 아니고, $x_0 \notin K^{\star\star}$이다. 곧 $K^{\star\star} \subseteq K$이고, (1)의 (i)과 합하면 $K^{\star\star} = K$이다. $x_0 \in K$이면 $\alpha < f(x_0)$인 모든 $\alpha$에서 $\alpha < f^{\star\star}(x_0)$이다. $f^{\star\star}(x_0) < f(x_0)$이라면 $\alpha = f^{\star\star}(x_0)$에서 모순이므로 $f(x_0) \le f^{\star\star}(x_0)$이고, (1)의 (ii)와 합하면 $f^{\star\star}(x_0) = f(x_0)$이다.

**(2)의 (ii).** (1)의 (ii)에 의해 $f^{\star\star}$가 닫힌 볼록함수이다.

**(3).** 켤레함수의 (4)에 의해 $D^{\star} \subseteq K^{\star}$이고 $D^{\star}$에서 $f^{\star} \le g^{\star}$이다. $g$가 닫힌 볼록함수이므로 $D^{\star} \ne \emptyset$이다(켤레함수의 (6)의 (i)). 이제 켤레함수의 (4)의 $f : K \to \mathbb{R}$와 $g : D \to \mathbb{R}$의 자리에 $g^{\star} : D^{\star} \to \mathbb{R}$와 $f^{\star} : K^{\star} \to \mathbb{R}$를 넣으면, $K^{\star\star} \subseteq D^{\star\star}$이고 $K^{\star\star}$에서 $g^{\star\star} \le f^{\star\star}$이다. (2)의 (i)에 의해 $D^{\star\star} = D$이고 $g^{\star\star} = g$이다.

**(4).** $f^{\star}$는 닫힌 볼록함수이므로(켤레함수의 (2)) $f^{\star}$에 (2)의 (i)을 쓸 수 있다. $f^{\star}$의 켤레함수는 $f^{\star\star}$이고 그 켤레함수가 $f^{\star}$이다. 이것이 (i)이다. (ii)에서는 (2)의 (i)에 의해 $f = f^{\star\star}$와 $g = g^{\star\star}$가 같은 함수의 켤레함수이다.

**(5).** 켤레함수의 (1)의 (ii)에 의해 $f$의 값의 집합이 아래로 유계인 것은 정확히 $0_{\mathbb{R}^n} \in K^{\star}$일 때이고, 이때 하한은 $-f^{\star}(0_{\mathbb{R}^n})$이다. $f^{\star\star}$의 켤레함수도 (4)의 (i)에 의해 $f^{\star}$이므로 $f^{\star\star}$에 대해서도 같은 말이 성립한다. $p$가 $f$의 최소점이면 공통의 하한은 $f(p)$이므로 $f(p) \le f^{\star\star}(p)$이고, (1)의 (ii)에 의해 $f^{\star\star}(p) \le f(p)$이다. 따라서 $f^{\star\star}(p)$는 하한과 같고 $p$는 $f^{\star\star}$의 최소점이다.

**(6).** $[0, 1]$에서 값이 $0$인 함수를 $h$라 하자. 네 집합
$$
\begin{gathered}
\{zx : 0 \le x \le 1\}, \\
\{-1\} \cup \{zx : 0 < x \le 1\}, \\
\{zx : 0 < x < 1\}, \quad \{0, z\}
\end{gathered}
$$
의 상한은 모두 $\max\{0, z\}$이다. 실제로 네 집합의 원소는 모두 $\max\{0, z\}$ 이하이다. $m < \max\{0, z\}$인 실수 $m$보다 큰 원소가 첫째와 넷째 집합에는 $0$이나 $z$로 있다. 둘째와 셋째 집합에는, $z > 0$이면 $1$에 가까운 $x < 1$에서, $z \le 0$이면 $0$에 가까운 $x > 0$에서 $zx > m$이므로 있다. 이 집합들은 차례로 $h$, (i), (ii), (iii)의 함수의 켤레함수를 정하는 집합이므로, 네 함수의 켤레함수는 같다. $h$는 닫힌집합 $[0, 1]$에서 정의된 상수함수이므로 [[convex-function|볼록]]이고 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. (2)의 (i)에 의해 $h$의 이중 켤레함수는 $h$이고, 이중 켤레함수는 켤레함수로 정해지므로 나머지 세 함수의 이중 켤레함수도 $h$이다.
:::

## 예시와 반례

:::example[점 네 개를 아래에서 감싸기]
$\{0, 1, 2, 3\}$에서 $f(0) = 1$, $f(1) = 0$, $f(2) = 3$, $f(3) = 2$라 합시다. 켤레함수는 $\mathbb{R}$에서 $f^{\star}(z) = \max\{-1, z, 2z - 3, 3z - 2\}$입니다. $2z - 3$은 $z$와 $3z - 2$의 평균 $2z - 1$보다 작으므로 최댓값에 나타나지 않습니다. 이제 $[0, 3]$에서 $g(x) = |x - 1|$이라 합시다. $zx - g(x)$는 $[0, 1]$과 $[1, 3]$에서 각각 일차식이므로 최댓값은 $x = 0, 1, 3$ 가운데 하나에서 나오고, $g^{\star}(z) = \max\{-1, z, 3z - 2\} = f^{\star}(z)$입니다. $g$는 닫힌 볼록함수이므로 $f^{\star\star} = g^{\star\star} = g$입니다. $x = 2$에서 $f$의 값은 $3$이지만 $f^{\star\star}$의 값은 $1$이고, 정의역은 점 네 개에서 구간 $[0, 3]$으로 늘었습니다.
:::

:::counterexample[이중 켤레함수의 최소점은 더 많을 수 있다]
$\mathbb{R}$에서 $f(x) = (1 + x^2)^{-1}$이라 합시다. $z \ne 0$이면 $zx - f(x) \ge zx - 1$이 위로 유계가 아니므로 $K^{\star} = \{0\}$이고, $f$의 값의 집합의 하한이 $0$이므로 $f^{\star}(0) = 0$입니다. 따라서 $f^{\star\star}$는 $\mathbb{R}$에서 값이 $0$인 함수입니다. (5)대로 하한은 같습니다. 그러나 $f$에는 최소점이 없고 $f^{\star\star}$에서는 모든 점이 최소점입니다.
:::

:::counterexample[볼록이라는 것만으로는 돌아오지 않는다]
(6)의 (i)과 (ii)의 함수는 볼록이지만 이중 켤레함수와 다릅니다. (i)에서는 정의역은 그대로이고 $0$에서의 값이 $1$에서 $0$으로 내려갔고, (ii)에서는 값은 그대로이고 정의역에 두 끝점이 더해졌습니다. (2)의 (i)에서 에피그래프가 닫힌집합이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[가운데가 솟은 함수]
$\mathbb{R}$에서 $f(x) = \bigl||x| - 1\bigr|$의 이중 켤레함수는 무엇입니까?

---

$g(x) = \max\{0, |x| - 1\}$입니다. $g$는 연속인 볼록함수이므로 닫힌 볼록함수이고 $g \le f$이므로, (3)에 의해 모든 $x$에서 $g(x) \le f^{\star\star}(x)$입니다. $|x| \ge 1$이면 $f^{\star\star}(x) \le f(x) = g(x)$입니다. $|x| < 1$이면 $x$는 $-1$과 $1$의 볼록 결합이고 $f^{\star\star}$는 두 점에서 $0$ 이하이므로 $f^{\star\star}(x) \le 0 = g(x)$입니다.
:::

:::check[켤레함수의 정의역이 한 점이면]
$f : K \to \mathbb{R}$가 닫힌 볼록함수이고 $K^{\star} = \{a\}$이면 $f$는 어떤 함수입니까?

---

$K = \mathbb{R}^n$이고 $c = f^{\star}(a)$라 할 때 $f(x) = \langle a, x \rangle - c$입니다. $\{\langle a, x \rangle - c\}$는 원소가 하나인 집합이므로 모든 $x$에서 위로 유계이고, $K^{\star\star} = \mathbb{R}^n$, $f^{\star\star}(x) = \langle a, x \rangle - c$입니다. (2)의 (i)에 의해 이것이 $f$입니다.
:::
