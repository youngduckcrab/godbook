---
title: 두 대립유전자의 선택
title_en: Selection with Two Alleles
aliases: [두 대립유전자의 선택 방정식, 방향성 선택, 이형접합 우세, 이형접합 열세, 초우성, 균형 다형성, directional selection, heterozygote advantage, overdominance, underdominance, heterozygote disadvantage, balanced polymorphism]
kind: theorem
field: mathematical-biology
msc: ["92D15", "37E05", "39A30"]
level: undergrad
summary: 대립유전자가 둘이고 적합도가 모두 양수일 때 선택 방정식은 단위구간의 순증가하는 사상이 된다. 이형접합의 적합도가 두 동형접합의 사이에 있는지, 가장 큰지, 가장 작은지에 따라 모든 출발점에서 빈도가 어디로 가는지를 정하고, 두 대립유전자가 함께 남는 빈도를 식으로 구한다.
requires: [real-number-arithmetic, order-properties-of-reals, continuous-function, continuity-of-sum-and-product, derivative-and-monotonicity, interval, mathematical-induction, sequence, limit-of-sequence, limits-preserve-inequalities, matrix, matrix-game, iterates-of-a-map, monotone-interval-maps, hardy-weinberg-law, selection-equation, mean-fitness-increases]
proof: full
sources:
  - ref: holsinger-population-genetics
    loc: "Patterns of natural selection 절부터 Stabilizing selection 절까지 (selection.tex:427–613)"
    checked: original
    note: "출처는 이형접합의 적합도가 사이에 있는 경우, 가장 작은 경우, 가장 큰 경우를 차례로 다루고, 뒤의 두 경우에 p̂ = s_2/(s_1 + s_2) 를 적는다(w_11 = 1 + s_1, w_22 = 1 + s_2 또는 1 − s_1, 1 − s_2, w_12 = 1). 이 항목의 p̂ 에 그 값을 넣으면 같은 식이 된다. 출처는 어디로 가는지를 평균 적합도의 그래프로 설명하고, 이 항목은 일차원 사상의 단조성으로 증명한다."
  - ref: coop-population-genetics
    loc: "변화량의 식 (One_locus_selection.tex:335–376), Diploid directional selection 소절 (같은 파일:433–501), Heterozygote advantage 소절 (같은 파일:655–694), Underdominance 문단 (같은 파일:815–832)"
    checked: original
    note: "Heterozygote advantage 소절에서 평형 빈도 p_e = s_2/(s_1 + s_2) 를 구하고, Underdominance 문단에서는 세 평형점의 안정성을 말로 설명한다. 433–480줄은 적합도를 1, 1 − sh, 1 − s 로 놓은 방향성 선택이며 (3)에 해당한다. 예시 '한쪽이 다른 쪽을 완전히 가리는 경우'는 h = 0, s = 1/2 인 경우이고, 499–501줄의 질문은 h = 0 일 때 A_1 이 정착에 다가가는 것이 더 느린 까닭을 묻는다."
  - ref: burger-migration-selection
    loc: "2.3절 Two alleles and the role of dominance, 식 (2.15), p.12, 식 (2.16)–(2.18)과 Figure 2.1, p.13"
    checked: original
    note: "출처는 w_11 = 1, w_12 = 1 − hs, w_22 = 1 − s (s > 0)로 놓고 h 의 범위로 경우를 나눈다. h < 0 이 이 항목의 (4), h > 1 이 (5), 0 ≤ h ≤ 1 이 (3)이다. (2.17)이 p̂ 이고 (2.18)이 p' − p 를 p̂ − p 의 배수로 적은 식이다. Figure 2.1 이 세 경우의 움직임을 보인다. 이 항목의 식에 w_11, w_12, w_22 를 넣으면 (2.17), (2.18)이 된다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\operatorname{Mix}_2$는 [[matrix-game|행렬 게임과 혼합 전략]]의 것이고, 선택 방정식의 함수 $F_W$와 평균 적합도는 [[selection-equation|선택 방정식]]의 것, 동형접합과 이형접합은 [[hardy-weinberg-law|하디–바인베르크 법칙]]의 것이다. 반복 $f^t$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. "$x \to y$"는 $t \to \infty$일 때 $f^t(x)$가 $y$로 [[limit-of-sequence|수렴한다]]는 뜻으로 쓴다.

$a$, $b$, $c$가 양수이고
$$
W = \begin{pmatrix} a & b \\ b & c \end{pmatrix}
$$
라 하자. 곧 $a$와 $c$는 두 동형접합의 적합도, $b$는 이형접합의 적합도이다. 대립유전자 $1$의 빈도를 $p \in [0, 1]$이라 하고 $q = 1 - p$로 쓴다. 빈도 $(p, q) \in \operatorname{Mix}_2$의 평균 적합도를 $\bar w(p) = ap^2 + 2bpq + cq^2$으로 쓰고
$$
f(p) = \frac{p(ap + bq)}{\bar w(p)}
$$
라 하자. $2b \ne a + c$일 때
$$
\hat p = \frac{b - c}{2b - a - c}
$$
로 쓴다.

1. (구간의 사상) 모든 $p \in [0, 1]$에서 $\bar w(p) > 0$이고 $F_W(p, q) = (f(p), 1 - f(p))$이다. $f$는 $[0, 1]$에서 $[0, 1]$로의 순증가인 연속함수이고, $f(0) = 0$, $f(1) = 1$이며
   $$
   \begin{aligned}
   &f(p) - p \\
   &\quad = \frac{pq\,\bigl((a - b)p + (b - c)q\bigr)}{\bar w(p)}
   \end{aligned}
   $$
   이다.
2. (차이가 없을 때) $a = b = c$이면 모든 $p \in [0, 1]$에서 $f(p) = p$이다.
3. (**방향성 선택**, directional selection) $a = b = c$가 아니라고 하자. $a \ge b \ge c$이면 $0 < p \le 1$인 모든 $p$에서 $p \to 1$이다. $a \le b \le c$이면 $0 \le p < 1$인 모든 $p$에서 $p \to 0$이다.
4. (**이형접합 우세**, heterozygote advantage) $b > a$이고 $b > c$이면 $0 < \hat p < 1$이고, $0 < p < 1$인 모든 $p$에서 $p \to \hat p$이다. $\hat p$는 $[0, 1]$에서 $\bar w$가 최댓값을 갖는 하나뿐인 점이다.
5. (**이형접합 열세**, heterozygote disadvantage) $b < a$이고 $b < c$이면 $0 < \hat p < 1$이고 $f(\hat p) = \hat p$이다. $0 \le p < \hat p$이면 $p \to 0$이고, $\hat p < p \le 1$이면 $p \to 1$이다. $\hat p$는 $[0, 1]$에서 $\bar w$가 최솟값을 갖는 하나뿐인 점이다.

양수 $a$, $b$, $c$는 모두 (2)–(5) 가운데 정확히 하나의 가정을 만족한다. 또 (4)와 (5)에서
$$
\bar w(\hat p) = \frac{b^2 - ac}{2b - a - c}
$$
이다.
:::

:::english
The set $\operatorname{Mix}_2$ is that of the entry on matrix games and mixed strategies, the function $F_W$ of the selection equation and the mean fitness are those of the entry on the selection equation, and homozygous and heterozygous are as in the entry on the Hardy–Weinberg law. The iterates $f^t$ are as in the entry on iterates and orbits of a map, and strictly increasing is as in the entry on derivatives and monotonicity. We write "$x \to y$" to mean that $f^t(x)$ converges to $y$ as $t \to \infty$.

Let $a$, $b$, $c$ be positive and let
$$
W = \begin{pmatrix} a & b \\ b & c \end{pmatrix}.
$$
That is, $a$ and $c$ are the fitnesses of the two homozygotes and $b$ is the fitness of the heterozygote. Let $p \in [0, 1]$ be the frequency of the allele $1$ and write $q = 1 - p$. We write $\bar w(p) = ap^2 + 2bpq + cq^2$ for the mean fitness of the frequency vector $(p, q) \in \operatorname{Mix}_2$, and let
$$
f(p) = \frac{p(ap + bq)}{\bar w(p)}.
$$
When $2b \ne a + c$ we write
$$
\hat p = \frac{b - c}{2b - a - c}.
$$

1. (A map of the interval) For every $p \in [0, 1]$ we have $\bar w(p) > 0$ and $F_W(p, q) = (f(p), 1 - f(p))$. The function $f$ is a strictly increasing continuous function from $[0, 1]$ to $[0, 1]$, with $f(0) = 0$, $f(1) = 1$ and
   $$
   \begin{aligned}
   &f(p) - p \\
   &\quad = \frac{pq\,\bigl((a - b)p + (b - c)q\bigr)}{\bar w(p)}.
   \end{aligned}
   $$
2. (No difference) If $a = b = c$, then $f(p) = p$ for every $p \in [0, 1]$.
3. (**Directional selection**) Suppose that $a = b = c$ does not hold. If $a \ge b \ge c$, then $p \to 1$ for every $p$ with $0 < p \le 1$. If $a \le b \le c$, then $p \to 0$ for every $p$ with $0 \le p < 1$.
4. (**Heterozygote advantage**) If $b > a$ and $b > c$, then $0 < \hat p < 1$, and $p \to \hat p$ for every $p$ with $0 < p < 1$. The point $\hat p$ is the only point of $[0, 1]$ at which $\bar w$ attains its maximum.
5. (**Heterozygote disadvantage**) If $b < a$ and $b < c$, then $0 < \hat p < 1$ and $f(\hat p) = \hat p$. If $0 \le p < \hat p$, then $p \to 0$, and if $\hat p < p \le 1$, then $p \to 1$. The point $\hat p$ is the only point of $[0, 1]$ at which $\bar w$ attains its minimum.

All positive $a$, $b$, $c$ satisfy the hypothesis of exactly one of (2)–(5). Moreover, in (4) and (5)
$$
\bar w(\hat p) = \frac{b^2 - ac}{2b - a - c}.
$$
:::

## 직관

대립유전자가 둘뿐이면 빈도는 수 하나 $p$로 적힙니다. 선택 방정식은 단위구간을 단위구간으로 보내는 함수가 되고, 그것도 늘 순증가합니다. 순증가하는 함수를 되풀이하면 점은 한 방향으로만 움직이므로, 지금 오른쪽으로 가는지 왼쪽으로 가는지만 알면 끝이 정해집니다.

방향을 정하는 것은 두 주변 적합도의 차입니다.
$$
\begin{aligned}
&(ap + bq) - (bp + cq) \\
&\quad = (a - b)p + (b - c)q
\end{aligned}
$$
앞 항은 대립유전자 $1$이 흔할 때 중요하고 뒤 항은 드물 때 중요합니다. $1$이 아주 드물면 $1$은 거의 늘 이형접합 안에 있고, 상대편은 거의 늘 동형접합 $(2, 2)$입니다. 그래서 $b$와 $c$를 견주면 됩니다.

이형접합이 가장 나으면 어느 쪽이든 아주 드물 때 유리합니다. 드물수록 이형접합으로 있을 때가 많기 때문입니다. 그래서 둘 다 있던 집단에서는 어느 쪽도 사라지지 않고 $\hat p$에서 균형을 이룹니다. 이형접합이 가장 못하면 반대입니다. 아주 드문 쪽이 불리하고, $\hat p$를 경계로 어느 편에서 출발했는지에 따라 한쪽이 집단 전체를 차지합니다.

이형접합이 두 동형접합의 사이에 있고 셋이 모두 같지는 않으면, 둘 다 있는 동안 한쪽이 늘 낫습니다. 그래서 둘 다 있던 집단은 어디에서 출발했든 그쪽으로 갑니다.

## 증명

:::idea
$f(p) - p$의 부호를 계산하고, 순증가하는 구간 사상에서는 반복이 고정점으로 단조롭게 수렴한다는 것을 쓴다. 고정점 사이에서는 부호가 일정하므로 어느 고정점인지가 정해진다. (4), (5)에서는 $(a - b)p + (b - c)q$를 $\hat p - p$의 배수로 바꾸어 쓴다.
:::

:::hint
$0 \le p < r \le 1$일 때 $f(r) - f(p)$를 통분하면 분자에서 $r - p$가 묶여 나온다.
:::

:::hint
$(a - b)p + (b - c)q = (2b - a - c)(\hat p - p)$이다.
:::

:::proof
**(1)** $p$와 $q$는 $0$ 이상이고 둘 다 $0$일 수는 없으며 $a, b, c > 0$이므로 $\bar w(p) > 0$이다. $W(p, q)$의 성분은 $ap + bq$와 $bp + cq$이므로 $F_W(p, q)$의 첫째 성분은 $f(p)$이고, 합이 $1$이므로 둘째 성분은 $1 - f(p)$이다. $F_W(p, q) \in \operatorname{Mix}_2$이므로 $0 \le f(p) \le 1$이다. $f$는 분모가 $0$이 되지 않는 다항식의 몫이므로 연속이다([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). $f(0) = 0$이고 $f(1) = a/a = 1$이다.

$0 \le p < r \le 1$이라 하고 $s = 1 - r$이라 하자. $1 - f(r) = s(br + cs)/\bar w(r)$이므로
$$
\begin{aligned}
&f(r) - f(p) \\
&= f(r)(1 - f(p)) - f(p)(1 - f(r)) \\
&= \frac{N}{\bar w(p)\,\bar w(r)}
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
N &= rq(ar + bs)(bp + cq) \\
&\quad - ps(ap + bq)(br + cs)
\end{aligned}
$$
이다. 두 곱을 전개하면 $ab$, $ac$, $b^2$, $bc$의 계수가 각각
$$
\begin{aligned}
&pr(rq - ps), \quad r^2q^2 - p^2s^2, \\
&rq \cdot sp - ps \cdot qr = 0, \quad qs(rq - ps)
\end{aligned}
$$
이다. $rq - ps = r(1 - p) - p(1 - r) = r - p$이므로
$$
\begin{aligned}
N &= (r - p)\bigl(ab\,pr \\
&\quad + ac(rq + ps) + bc\,qs\bigr)
\end{aligned}
$$
이다. $r > 0$이고 $q > 0$이므로 $ac \cdot rq > 0$이고 $N > 0$이다. 곧 $f$는 순증가이다.

$p + q = 1$을 쓰면
$$
\begin{aligned}
&f(p) - p = p\,\frac{(ap + bq) - \bar w(p)}{\bar w(p)}, \\
&\bar w(p) = p(ap + bq) + q(bp + cq)
\end{aligned}
$$
이고, $(ap + bq) - \bar w(p) = q\bigl((ap + bq) - (bp + cq)\bigr)$이다. 이것으로 마지막 식을 얻는다.

아래에서 $d(p) = (a - b)p + (b - c)q$로 쓴다. $0 < p < 1$일 때 $f(p) - p$의 부호는 $d(p)$의 부호와 같다. 또 (1)에 의해 $f$는 단조증가인 구간 사상이므로, [[monotone-interval-maps|단조인 함수의 반복]]의 (3)에 의해 모든 $p \in [0, 1]$에서 $f^t(p)$는 $f$의 고정점으로 수렴한다. 같은 항목의 (2)의 (i)에 의해 $f(p) \ge p$이면 $f^t(p)$는 $t$에 대해 단조증가이고, $f(p) \le p$이면 단조감소이다.

**(2)** $d(p) = 0$이므로 $f(p) = p$이다.

**(3)** $a \ge b \ge c$이고 셋이 모두 같지는 않다고 하자. $a - b$와 $b - c$는 $0$ 이상이고 적어도 하나가 양수이므로 $0 < p < 1$이면 $d(p) > 0$이고 $f(p) > p$이다. 따라서 $f$의 고정점은 $0$과 $1$뿐이다. $0 < p < 1$이면 $f^t(p)$는 단조증가이므로 극한은 $p$ 이상이고, 고정점이므로 $1$이다. $p = 1$은 고정점이므로 이때도 극한이 $1$이다. $a \le b \le c$이면 $d(p) < 0$이므로, 같은 계산으로 $0 < p < 1$에서 $f^t(p)$는 단조감소이고 극한은 $p$ 이하인 고정점 $0$이다.

(4)와 (5)에서는 $D = 2b - a - c$라 하자. $D = (b - a) + (b - c)$이고, 두 경우에 $b - a$와 $b - c$는 둘 다 양수이거나 둘 다 음수이므로 $D \ne 0$이고 $\hat p = (b - c)/D$와 $1 - \hat p = (b - a)/D$는 모두 양수이다. 곧 $0 < \hat p < 1$이다. 또
$$
d(p) = (b - c) - Dp = D(\hat p - p)
$$
이므로 $d(\hat p) = 0$이고 $f(\hat p) = \hat p$이며, $f$의 고정점은 $0$, $\hat p$, $1$뿐이다.

**(4)** $D > 0$이다. $0 < p < \hat p$이면 $d(p) > 0$이므로 $f^t(p)$는 단조증가이다. $f$가 순증가이므로 귀납법에 의해 모든 $t$에서 $f^t(p) < f^t(\hat p) = \hat p$이다. 따라서 극한은 $p$ 이상이고 $\hat p$ 이하인 고정점, 곧 $\hat p$이다. $\hat p < p < 1$이면 $d(p) < 0$이므로 $f^t(p)$는 단조감소이고, 모든 $t$에서 $f^t(p) > \hat p$이므로 극한은 $\hat p$ 이상이고 $p$ 이하인 고정점 $\hat p$이다. $p = \hat p$이면 모든 $t$에서 $f^t(p) = \hat p$이다.

**(5)** $D < 0$이다. $0 < p < \hat p$이면 $d(p) < 0$이므로 $f^t(p)$는 단조감소이고 극한은 $p$ 이하인 고정점 $0$이다. $\hat p < p < 1$이면 $d(p) > 0$이므로 $f^t(p)$는 단조증가이고 극한은 $p$ 이상인 고정점 $1$이다. $p = 0$과 $p = 1$은 고정점이다.

**(평균 적합도)** $q = 1 - p$를 넣으면
$$
\bar w(p) = -Dp^2 + 2(b - c)p + c
$$
이고 $b - c = D\hat p$이므로
$$
\begin{aligned}
\bar w(p) &= -D(p - \hat p)^2 + D\hat p^{\,2} + c, \\
\bar w(\hat p) &= \frac{(b - c)^2 + cD}{D} = \frac{b^2 - ac}{D}
\end{aligned}
$$
이다. $D > 0$이면 $\bar w(p)$는 $p = \hat p$에서만 가장 크고, $D < 0$이면 $p = \hat p$에서만 가장 작다.

**(경우의 나눔)** $b$가 $a$와 $c$보다 모두 크면 (4), 모두 작으면 (5)이다. 둘 다 아니면 $b$는 $a$와 $c$의 사이에 있거나 그 하나와 같으므로 $a \ge b \ge c$이거나 $a \le b \le c$이고, 셋이 같으면 (2), 아니면 (3)이다. 네 가정은 겹치지 않는다.
:::

## 예시와 반례

:::example[이형접합이 가장 나은 경우]
만든 수 $a = \frac12$, $b = 1$, $c = \frac34$를 봅시다. $D = 2 - \frac54 = \frac34$이고 $\hat p = \frac{1/4}{3/4} = \frac13$입니다. $0 < p < 1$인 어디에서 출발해도 대립유전자 $1$의 빈도는 $\frac13$로 갑니다. 이때의 평균 적합도는 $\frac{1 - 3/8}{3/4} = \frac56$입니다.

가장 나은 유전자형의 적합도는 $1$인데 집단의 평균은 거기에 이르지 못합니다. 모두가 이형접합이어도 다음 세대의 절반은 동형접합으로 태어나기 때문입니다.
:::

:::example[출발점이 결과를 가르는 경우]
$a = 1$, $b = \frac12$, $c = \frac34$이면 $D = 1 - \frac74 = -\frac34$이고 $\hat p = \frac{-1/4}{-3/4} = \frac13$입니다. $p = 0.3$에서 출발하면 $1$이 사라지고 $p = 0.4$에서 출발하면 $2$가 사라집니다. $p < \frac13$에서 출발한 집단은 평균 적합도가 $\frac34$인 쪽으로 갑니다. 반대쪽 끝의 평균 적합도는 $1$로 더 크지만, $f$가 순증가이고 $\hat p$가 고정점이므로 $\hat p$를 건너뛸 수 없습니다. [[mean-fitness-increases|평균 적합도의 증가]]는 여기서도 성립하지만, 오르막의 끝이 가장 높은 곳은 아닙니다.
:::

:::example[한쪽이 다른 쪽을 완전히 가리는 경우]
$a = b = 1$이고 $c = \frac12$라 합시다. 이형접합이 동형접합 $(1, 1)$과 똑같습니다. $a \ge b \ge c$이고 모두 같지는 않으므로 (3)에 의해 $0 < p \le 1$이면 $p \to 1$입니다. 그런데 $q$가 작으면 $2$는 거의 이형접합 안에 숨어 있어서 줄어드는 빠르기가 느립니다. $q > 0$이면
$$
\frac{1 - f(p)}{q} = \frac{p + \frac12 q}{1 - \frac12 q^2} = \frac{1 - \frac12 q}{1 - \frac12 q^2}
$$
이고, $q$가 $0$에 가까우면 이 비는 $1$에 가깝습니다.
:::

:::counterexample[적합도가 0 인 동형접합이 둘이면 두 끝에서 식이 없다]
양수라는 가정을 빼고 $a = c = 0$, $b = 1$로 두면 $\bar w(0) = \bar w(1) = 0$이라 $f$는 두 끝에서 정해지지 않습니다. $0 < p < 1$에서는 $f(p) = \frac{pq}{2pq} = \frac12$이므로 한 번에 $\frac12$이 됩니다. 이때 $f$는 순증가도 아닙니다.
:::

## 확인 질문

:::check[방향성 선택에서 이형접합의 적합도 b 는 결과를 바꿀까요?]
$a > c$이고 $a \ge b \ge c$이면 $b$가 무엇이든 $0 < p \le 1$에서 극한은 $1$입니다. 다만 가는 길은 달라집니다. $b > a$가 되는 순간 (4)로 넘어가 극한이 $\hat p$로 바뀝니다.
:::

:::check[이형접합 우세에서 두 동형접합의 적합도가 같으면 어떻게 될까요?]
$a = c < b$이면 $\hat p = \frac{b - a}{2(b - a)} = \frac12$입니다. 두 대립유전자의 처지가 대칭이므로 반반에서 균형을 이룹니다.
:::
