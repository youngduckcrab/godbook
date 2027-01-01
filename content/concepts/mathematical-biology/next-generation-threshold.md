---
title: 차세대 행렬과 문턱
title_en: The Next-Generation Matrix and the Threshold
aliases: [차세대 행렬, 차세대 행렬 방법, 기초 재생산수의 문턱 정리, 여러 무리가 있는 모형의 재생산수, next-generation matrix, next-generation matrix method, basic reproduction number as a spectral radius]
kind: theorem
field: mathematical-biology
msc: ["92D30", "15B48", "34D20"]
level: undergrad
proof: full
summary: "감염된 사람이 여러 무리에 나뉘어 있을 때, 새로 감염시키는 행렬과 무리 사이를 옮기고 빠져나가는 행렬로 차세대 행렬을 만들고 그 스펙트럼 반지름을 기초 재생산수라 한다. 이 수가 1 보다 작은지, 같은지, 큰지가 선형화한 방정식의 근의 실수부의 부호와 맞아떨어짐을 증명하고, 감염이 없는 평형점의 안정성을 판정한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, matrix, matrix-product, matrix-vector-product, modulus-of-complex-number, complex-field, open-set-in-metric-space, m-matrix, stochastic-matrix, spectral-radius, complex-roots-of-characteristic-polynomial, equilibrium-and-stability, total-derivative, block-triangular-determinant, irreducible-nonnegative-matrix, net-reproduction-number, eigenvalues-of-complexified-real-matrix, eigenvalue-over-a-field, powers-of-a-matrix-and-spectral-radius, neumann-series-of-a-matrix, inverse-matrix-properties, componentwise-order-on-rn, comparison-of-perron-roots, asymptotic-stability-by-linearization, instability-by-linearization, sir-with-births-and-deaths]
sources:
  - ref: segovia-petri-nets-epidemiology
    loc: "3.1절 (pp.19–20), 4.1절 Definition 26, 27, Lemma 28 (p.26), 4.2절 첫머리와 Theorem 2 (p.27)"
    checked: original
    note: "출처의 기호 F, V 와 FV^(−1) 을 그대로 쓴다. Lemma 28 은 F 의 성분이 0 이상이고 V 가 정칙 M-행렬이면 R0 가 1 보다 작은 것과 F − V 의 고윳값의 실수부가 모두 음수인 것이 같다는 말이고, 이 항목의 (2)의 (i)이다. 출처는 그 증명을 다른 논문에 맡긴다. 이 항목의 증명은 M-행렬의 조건 가운데 양의 벡터로 적은 것과 페론 근의 비교를 쓴다. Theorem 2 는 감염이 없는 평형점의 안정성이고 이 항목의 (3)에 해당한다. 출처는 페트리 그물이 만족할 가정 (G1)–(G5)에서 야코비 행렬의 블록 꼴을 얻고(3.1절의 (A1)–(A5)에 대응하는 가정이다), 이 항목은 그 블록 꼴을 바로 가정한다."
  - ref: li-schneider-perron-frobenius
    loc: "1절 식 (5)와 그 아래의 문단 (p.2)"
    checked: original
    note: "출처는 이산 시간의 행렬 모형에서 Q = F(I − T)^(−1) 을 next generation matrix 라 하고 그 스펙트럼 반지름을 net reproductive rate 라 부르며, basic reproduction ratio 라는 이름도 적는다. 이 항목의 (4)가 두 설정을 잇는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$m$이 자연수이고 $F$, $V$가 $m \times m$ 실행렬이며, $F \ge O$이고 $V$는 [[m-matrix|정칙 M-행렬]]이라 하자. 행렬의 $A \le B$, $A \ge O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서, $\operatorname{spr}$은 [[spectral-radius|스펙트럼 반지름]]의 것이다. 정칙 M-행렬의 (1)에 의해 $V$는 가역이다.
$$
\begin{aligned}
G &= FV^{-1}, \\
\mathcal{R} &= \operatorname{spr}(G)
\end{aligned}
$$
라 하고, $G$를 $(F, V)$의 **차세대 행렬**(next-generation matrix), $\mathcal{R}$을 $(F, V)$의 **기초 재생산수**(basic reproduction number)라 한다. 아래에서 행렬의 **근**은 그 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]을 뜻한다. 다음이 성립한다.

1. ($G$의 부호) $G \ge O$이다. $F = O$이면 $\mathcal{R} = 0$이고, $m = 1$이면 $\mathcal{R}$은 $F$의 성분을 $V$의 성분으로 나눈 수이다.
2. (문턱)
   - (i) $\mathcal{R} < 1$인 것은 정확히 $F - V$의 모든 근의 실수부가 음수일 때이다.
   - (ii) $\mathcal{R} = 1$인 것은 정확히 $F - V$의 모든 근의 실수부가 $0$ 이하이고 실수부가 $0$인 근이 있을 때이다.
   - (iii) $1 < \mathcal{R}$인 것은 정확히 $F - V$의 근 가운데 실수부가 양수인 것이 있을 때이다.
3. (평형점의 안정성) $k$가 $0$ 이상인 정수이고 $n = m + k$라 하자. $U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$이 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하며, $p \in U$가 $x' = f(x)$의 평형점이고 $f$는 $p$에서 [[total-derivative|전미분가능]]하다고 하자. $k = 0$이면 $[Df(p)] = F - V$라 하자. $1 \le k$이면 $k \times m$ 행렬 $C$와 모든 근의 실수부가 음수인 $k \times k$ 행렬 $H$가 있어, [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 표기로
   $$
   [Df(p)] = \begin{pmatrix} F - V & O \\ C & H \end{pmatrix}
   $$
   라 하자. 그러면 $\mathcal{R} < 1$일 때 $p$는 점근 안정이고, $1 < \mathcal{R}$일 때 $p$는 불안정이다.
4. (순재생산수와의 관계) $T$가 $T \ge O$이고 $\operatorname{spr}(T) < 1$인 $m \times m$ 행렬이면 $I_m - T$는 정칙 M-행렬이다. 여기에 더해 $F \ne O$이고 $T + F$가 [[irreducible-nonnegative-matrix|기약 비음행렬]]이면, $(F, I_m - T)$의 차세대 행렬과 기초 재생산수는 [[net-reproduction-number|순재생산수와 성장률]]의 $G$와 $R_0$이다.
:::

:::english
Let $m$ be a natural number and $F$, $V$ be $m \times m$ real matrices such that $F \ge O$ and $V$ is a nonsingular M-matrix. The relations $A \le B$, $A \ge O$ for matrices are the componentwise order of the entry on probability vectors and transition matrices, and $\operatorname{spr}$ is the spectral radius. By (1) of the entry on nonsingular M-matrices, $V$ is invertible. Put
$$
\begin{aligned}
G &= FV^{-1}, \\
\mathcal{R} &= \operatorname{spr}(G).
\end{aligned}
$$
$G$ is called the **next-generation matrix** of $(F, V)$, and $\mathcal{R}$ the **basic reproduction number** of $(F, V)$. Below, a **root** of a matrix means a complex root of its characteristic polynomial. Then the following hold.

1. (Sign of $G$) $G \ge O$. If $F = O$, then $\mathcal{R} = 0$, and if $m = 1$, then $\mathcal{R}$ is the entry of $F$ divided by the entry of $V$.
2. (Threshold)
   - (i) $\mathcal{R} < 1$ exactly when all roots of $F - V$ have negative real part.
   - (ii) $\mathcal{R} = 1$ exactly when all roots of $F - V$ have real part at most $0$ and some root has real part $0$.
   - (iii) $1 < \mathcal{R}$ exactly when some root of $F - V$ has positive real part.
3. (Stability of an equilibrium point) Let $k$ be an integer with $0 \le k$ and $n = m + k$. Let $U$ be an open subset of $\mathbb{R}^n$, let $f : U \to \mathbb{R}^n$ satisfy the hypothesis of the entry on equilibrium points and asymptotic stability, let $p \in U$ be an equilibrium point of $x' = f(x)$, and let $f$ be totally differentiable at $p$. If $k = 0$, assume $[Df(p)] = F - V$. If $1 \le k$, assume that there are a $k \times m$ matrix $C$ and a $k \times k$ matrix $H$ all of whose roots have negative real part such that, in the notation of the entry on determinants of block triangular matrices,
   $$
   [Df(p)] = \begin{pmatrix} F - V & O \\ C & H \end{pmatrix}.
   $$
   Then $p$ is asymptotically stable if $\mathcal{R} < 1$, and unstable if $1 < \mathcal{R}$.
4. (Relation to the net reproduction number) If $T$ is an $m \times m$ matrix with $T \ge O$ and $\operatorname{spr}(T) < 1$, then $I_m - T$ is a nonsingular M-matrix. If moreover $F \ne O$ and $T + F$ is an irreducible nonnegative matrix, then the next-generation matrix and the basic reproduction number of $(F, I_m - T)$ are the $G$ and $R_0$ of the entry on the net reproduction number and the growth rate.
:::

## 직관

감염된 사람이 여러 무리에 나뉘어 있다고 합시다. 옮기는 힘이 다른 무리일 수도 있고, 아직 옮기지 못하는 단계와 옮기는 단계일 수도 있습니다. 감염된 사람이 아주 적을 때 각 무리의 수 $y$는 $y' = (F - V)y$를 따른다고 볼 수 있습니다. $F$는 새로 감염되는 일을, $V$는 이미 감염된 사람이 무리를 옮기거나 빠져나가는 일을 적습니다.

수가 늘지 줄지는 $F - V$의 근이 정합니다. 그런데 그것만 보면 세대가 보이지 않습니다. 그래서 세는 방법을 바꿉니다. $V^{-1}$의 $(i, j)$ 성분은 $j$번째 무리에 들어온 한 사람이 $i$번째 무리에서 보내는 평균 시간으로 읽을 수 있습니다. 거기에 $F$를 곱하면 그 사람이 평생 각 무리에 만들어 내는 새 감염의 수가 됩니다. 이것이 $G = FV^{-1}$이고, 한 세대를 다음 세대로 옮기는 행렬이므로 차세대 행렬이라 부릅니다. 세대가 거듭될 때 수가 몇 배씩 되는지를 나타내는 것이 $G$의 스펙트럼 반지름입니다.

(2)는 시간으로 센 답과 세대로 센 답이 늘 같은 쪽을 가리킨다는 정리입니다. 두 수의 크기가 같다는 말은 아닙니다. $\mathcal{R}$은 얼마나 빨리 느는지를 말하지 않고, 느는지 주는지만 말합니다.

시간이 한 걸음씩 가는 모형에서 같은 일을 한 것이 [[net-reproduction-number|순재생산수와 성장률]]입니다. 거기서는 성장률을 $1$과 견주었고 여기서는 근의 실수부를 $0$과 견줍니다. $\mathcal{R}$이라는 글자를 쓰는 것은 회복한 사람의 비율 $R$, 그리고 그 항목의 $R_0$와 헷갈리지 않기 위해서입니다.

## 증명

:::idea
$V - F$도 대각 밖의 성분이 $0$ 이하이므로 정칙 M-행렬인지 물을 수 있고, $V - F = (I_m - G)V$이다. 이것으로 (2)의 (i)을 얻는다. 나머지는 $V$를 $V + tI_m$으로 바꾼 것에 (i)을 쓰고 $t$를 $0$으로 보낸다. 그때 재생산수가 어떻게 변하는지는 정칙 M-행렬의 (4)가 어림해 준다.
:::

:::hint
$\mathcal{R} < 1$이면 $(I_m - G)^{-1} \ge O$이다. $(V - F)^{-1}$은 무엇인가?
:::

:::hint
거꾸로 $x > 0$이고 $(V - F)x > 0$이면 $z = Vx$에 대하여 $Gz$와 $z$를 견주어 보라.
:::

:::hint
$F - (V + tI_m)$의 근은 $F - V$의 근에서 $t$를 뺀 것이다.
:::

:::proof
행렬의 부등식을 곱하고 더하는 것은 확률벡터와 전이행렬의 (4)에 의한다. 아래에서 자주 쓰는 사실을 적어 둔다. $A$가 $m \times m$ 실행렬이고 $a$, $b$가 실수이며 $a \ne 0$이면, $aA + bI_m$의 근은 정확히 $A$의 근 $c$에 대한 $ac + b$이다. [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)와 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해, $c$가 $A$의 근인 것은 $0$이 아닌 $z \in \mathbb{C}^m$이 있어 $\iota(A)z = cz$인 것과 같고, 이 식은 $(a\iota(A) + bI_m)z = (ac + b)z$와 같기 때문이다.

**(1)** $F \ge O$이고 정칙 M-행렬의 (1)에 의해 $V^{-1} \ge O$이므로 $G \ge O$이다. $F = O$이면 $G = O$이고 스펙트럼 반지름의 (5)에 의해 $\mathcal{R} = 0$이다. $m = 1$이면 $G$의 성분은 $F$의 성분을 $V$의 성분으로 나눈 $0$ 이상의 수이고, 그것이 $G$의 단 하나의 고윳값이다.

**(2)의 (i)** $V - F$의 대각 밖의 성분은 $v_{i,j} - f_{i,j} \le 0$이다. 위의 사실에 의해 $F - V$의 근은 $V - F$의 근의 부호를 바꾼 것이므로, 정칙 M-행렬의 (1)에 의해 $F - V$의 모든 근의 실수부가 음수인 것은 정확히 $V - F$가 정칙 M-행렬일 때이다.

$\mathcal{R} < 1$이라 하자. [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 $G$의 거듭제곱은 $O$로 수렴하고, [[neumann-series-of-a-matrix|거듭제곱이 영행렬로 가는 행렬의 노이만 급수]]의 (1), (3)에 의해 $I_m - G$는 가역이고 $(I_m - G)^{-1} \ge O$이다. $V - F = (I_m - G)V$이므로 [[inverse-matrix-properties|역행렬의 성질]]의 (3)에 의해 $V - F$는 가역이고
$$
(V - F)^{-1} = V^{-1}(I_m - G)^{-1} \ge O
$$
이다. 따라서 $V - F$는 정칙 M-행렬이다.

거꾸로 $V - F$가 정칙 M-행렬이라 하자. 정칙 M-행렬의 (1)에 의해 $x > 0$이고 $(V - F)x > 0$인 $x \in \mathbb{R}^m$이 있다. $z = Vx$라 하면 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (2), (3)에 의해 $z = (V - F)x + Fx > 0$이고
$$
\begin{aligned}
Gz &= Fx \\
&= z - (V - F)x < z
\end{aligned}
$$
이다. [[comparison-of-perron-roots|페론 근의 비교]]의 (1)의 (ii)에 의해 $\mathcal{R} = \operatorname{spr}(G) < 1$이다.

**(2)의 (ii), (iii)** 양수 $t$에 대하여 $V_t = V + tI_m$이라 하자. 정칙 M-행렬의 (3)에 의해 $V_t$는 정칙 M-행렬이다. $G_t = FV_t^{-1}$, $\mathcal{R}_t = \operatorname{spr}(G_t)$라 하자. $F - V_t = (F - V) - tI_m$이므로, (i)을 $(F, V_t)$에 쓰면 $\mathcal{R}_t < 1$인 것은 정확히 $F - V$의 모든 근의 실수부가 $t$보다 작을 때이다. 다음을 보인다.

> $\mathcal{R} \le 1$인 것은 정확히 모든 양수 $t$에서 $\mathcal{R}_t < 1$일 때이다.

$\mathcal{R} \le 1$이고 $t$가 양수라 하자. $s$를 모든 $i$에서 $v_{i,i} + t \le s$인 수라 하면 $0 < v_{i,i}$이므로 $t < s$이다. 정칙 M-행렬의 (4)의 둘째 부등식에 $F$를 왼쪽에서 곱하면 $G_t \le (1 - t/s)G$이고, 페론 근의 비교의 (1)의 (iii)과 스펙트럼 반지름의 (1)의 (ii)에 의해 $\mathcal{R}_t \le (1 - t/s)\mathcal{R} < 1$이다.

거꾸로 모든 양수 $t$에서 $\mathcal{R}_t < 1$이라 하고 $\varepsilon$이 양수라 하자. $V^{-1}$의 양수인 성분은 유한 개이므로, 양수 $t$를 작게 잡아 $V^{-1}$의 양수인 모든 성분 $(V^{-1})_{i,j}$에서
$$
t\,\bigl((V^{-1})^2\bigr)_{i,j} \le \frac{\varepsilon}{1 + \varepsilon}(V^{-1})_{i,j}
$$
이게 한다. 정칙 M-행렬의 (4)의 첫째 부등식에 의해 그런 성분에서 $(V^{-1})_{i,j} \le (1 + \varepsilon)(V_t^{-1})_{i,j}$이고, $V^{-1}$의 성분이 $0$인 자리에서는 $V_t^{-1} \ge O$이므로 같은 부등식이 성립한다. 따라서 $V^{-1} \le (1 + \varepsilon)V_t^{-1}$, $G \le (1 + \varepsilon)G_t$이고 $\mathcal{R} \le (1 + \varepsilon)\mathcal{R}_t < 1 + \varepsilon$이다. $\varepsilon$은 어느 양수여도 되므로 $\mathcal{R} \le 1$이다.

이 사실에 의해 $\mathcal{R} \le 1$인 것은 정확히 $F - V$의 모든 근의 실수부가 모든 양수 $t$보다 작을 때, 곧 모든 근의 실수부가 $0$ 이하일 때이다. 양쪽을 부정하면 (iii)이다. $\mathcal{R} = 1$인 것은 $\mathcal{R} \le 1$이고 $\mathcal{R} < 1$은 아닌 것이므로 (i)에서 (ii)가 나온다.

**(3)** $A = [Df(p)]$라 하자. $k = 0$이면 $A = F - V$이다. $1 \le k$일 때 $A$의 근을 본다. $w \in \mathbb{C}^n$의 처음 $m$개의 성분을 $w' \in \mathbb{C}^m$, 나머지를 $w'' \in \mathbb{C}^k$로 쓰면 $\iota(A)w = cw$는
$$
\begin{aligned}
\iota(F - V)w' &= cw', \\
\iota(C)w' + \iota(H)w'' &= cw''
\end{aligned}
$$
와 같다.

$c$가 $A$의 근이면 이런 $w \ne 0$이 있다. $w' \ne 0$이면 $c$는 $F - V$의 근이고, $w' = 0$이면 $w'' \ne 0$이므로 $c$는 $H$의 근이다. 따라서 $\mathcal{R} < 1$이면 (2)의 (i)과 $H$의 가정에 의해 $A$의 모든 근의 실수부가 음수이고, [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 $p$는 점근 안정이다.

$1 < \mathcal{R}$이라 하자. (2)의 (iii)에 의해 실수부가 양수인 $F - V$의 근 $c$와 $\iota(F - V)w' = cw'$인 $w' \ne 0$이 있다. $c$는 $H$의 근이 아니므로 체 위의 고윳값과 대각화의 (2)에 의해 $\iota(H) - cI_k$는 가역이고, $w'' = -(\iota(H) - cI_k)^{-1}\iota(C)w'$로 두면 두 식이 모두 성립한다. 따라서 $c$는 $A$의 근이고, [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (1)에 의해 $p$는 불안정이다. $k = 0$일 때도 같은 두 판정으로 결론을 얻는다.

**(4)** $V = I_m - T$의 대각 밖의 성분은 $-t_{i,j} \le 0$이고, $s = 1$, $B = T$로 정칙 M-행렬의 (1)의 (가)가 성립한다. 나머지 가정이 있으면 순재생산수와 성장률의 조건이 모두 성립하고, 두 항목의 $G$는 모두 $F(I_m - T)^{-1}$이다.
:::

## 예시와 반례

:::example[무리가 하나인 경우]
$m = 1$이고 $F$의 성분이 $\beta$, $V$의 성분이 $\gamma + \mu$이면 $\mathcal{R} = \beta/(\gamma + \mu)$입니다. [[sir-with-births-and-deaths|출생과 사망이 있는 SIR 모형]]에서 좌표의 순서를 $(I, S)$로 바꾸면 평형점 $(0, 1)$에서의 야코비 행렬은 (3)의 꼴이고 $C = (-\beta)$, $H = (-\mu)$입니다. 그래서 (3)은 그 항목의 결론 가운데 $\mathcal{R} < 1$일 때의 점근 안정과 $1 < \mathcal{R}$일 때의 불안정을 다시 줍니다.
:::

:::example[무리가 둘인 수의 예]
$$
\begin{aligned}
F &= \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \\
V &= \begin{pmatrix} 2 & 0 \\ -1 & 3 \end{pmatrix}
\end{aligned}
$$
라 합시다. 새로 감염된 사람은 모두 첫째 무리에 들어오고, 첫째 무리에서 둘째 무리로 옮겨 가기도 합니다.
$$
\begin{aligned}
V^{-1} &= \frac{1}{6}\begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}, \\
G &= \frac{1}{6}\begin{pmatrix} 5 & 4 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이므로 $\mathcal{R} = 5/6$입니다. $F - V$의 대각합은 $-4$, 행렬식은 $1$이므로 두 근의 실수부는 음수이고 (2)와 맞습니다. $F$를 두 배로 하면 $\mathcal{R} = 5/3$이 되고, $2F - V$의 행렬식은 $-4$이므로 양수인 근이 있습니다.
:::

:::counterexample[재생산수가 크면 더 빨리 는다는 짐작]
$m = 1$이고 $F = (2)$, $V = (1)$이면 $\mathcal{R} = 2$이고 $F - V = (1)$입니다. $F = (15)$, $V = (10)$이면 $\mathcal{R} = 3/2$로 더 작지만 $F - V = (5)$로 더 큽니다. $\mathcal{R}$은 세대마다 몇 배가 되는지를 세고, 한 세대가 얼마나 짧은지는 세지 않습니다.
:::

:::counterexample[V 가 정칙 M-행렬이 아닌 나눔]
$m = 1$이고 $F = (0)$, $V = (-1)$이라 합시다. $V$는 가역이고 $FV^{-1}$의 스펙트럼 반지름은 $0$이지만 $F - V = (1)$이어서 수는 늘어납니다. 행렬 하나를 $F - V$의 꼴로 나누는 방법은 여럿이고, 아무렇게나 나누면 (2)가 성립하지 않습니다. $V$가 정칙 M-행렬이라는 가정이 $F$가 없을 때 감염된 사람이 사라진다는 것을 보장합니다.
:::

:::counterexample[재생산수가 정확히 1 일 때 (3)으로 판정하려는 경우]
(3)은 $\mathcal{R} = 1$일 때 아무 말도 하지 않습니다. 실제로 답이 하나로 정해지지 않습니다. 한 변수 방정식 $y' = -y^3$과 $y' = y^3$은 모두 $F = V = (1)$로 나눌 수 있어 $\mathcal{R} = 1$이지만, 평형점 $0$은 앞의 것에서는 점근 안정이고 뒤의 것에서는 불안정입니다.
:::

## 확인 질문

:::check[$F$를 양수 $c$배 하면 $\mathcal{R}$은 어떻게 되고, 문턱에 오는 $c$는 얼마입니까?]
$G$가 $c$배가 되므로 $\mathcal{R}$도 $c$배가 됩니다. $\mathcal{R}$이 양수이면 $cF - V$의 근의 실수부 가운데 가장 큰 수가 $0$이 되는 것은 정확히 $c = 1/\mathcal{R}$일 때입니다. $\mathcal{R}$이 $0$이면 어떤 $c$를 곱해도 모든 근의 실수부가 음수입니다.
:::

:::check[(2)의 (i)의 증명에서 $G$가 기약이라는 가정은 어디에 쓰였습니까?]
쓰이지 않았습니다. 무리가 서로 이어져 있지 않아도 됩니다. 쓴 것은 양의 벡터 $z$에서 $Gz < z$이면 스펙트럼 반지름이 $1$보다 작다는 것이고, 이것은 성분이 $0$ 이상인 모든 정사각행렬에서 성립합니다.
:::
