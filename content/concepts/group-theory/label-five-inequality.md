---
title: 표가 5 인 변의 부등식
title_en: Inequality for an Edge with Label Five
aliases: [표 5 의 양쪽, 황금비와 콕세터 그래프, cos(π/5)의 값, label five in Coxeter graphs, cosine of 36 degrees]
kind: lemma
field: group-theory
msc: ["20F55", "15A63"]
level: undergrad
summary: "한 줄로 늘어선 콕세터 그래프에서 표가 5인 변이 하나이고 나머지 표가 3이면, 그 변의 양쪽에 있는 꼭짓점의 개수는 황금비가 든 부등식을 만족한다. 그래서 양의 정부호가 될 수 있는 것은 양쪽의 개수가 1과 1, 1과 2, 1과 3일 때뿐이다."
requires: [positive-definite-coxeter-graph, coxeter-matrix-and-coxeter-group, geometric-form-of-a-coxeter-matrix, cauchy-schwarz-inequality, inner-product-space, linear-independence, trigonometric-addition-formulas, inverse-cosine, square-root-exists, finite-sum-of-reals]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.3절의 곱 c_st c_ts 의 값의 표 p.12, 2.6절 Theorem p.12, Table 3 의 H_3, H_4 와 I_2(m) p.13"
    checked: original
    note: "출처의 Table 3 에서 표 5 가 나타나는 그래프는 I_2(5), H_3, H_4 이고 (3)의 다섯 쌍을 순서를 무시하고 셋으로 본 것과 맞는다. 2.3절의 표에서 위수 5 의 값 (3 + √5)/2 는 (1)의 γ² 이다. 분류의 증명은 다른 책으로 미룬다. 이 항목의 부등식은 두 벡터에 코시–슈바르츠 부등식을 써서 직접 얻는다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.4 Coxeter subdiagrams, Figure 9, p.21; 5.6 Regular polyhedra and tessellations, Corollary 40, p.28–29"
    checked: original
    note: "표가 차례로 5, 3, 3, 3 인 줄과 3, 5, 3 인 줄은 출처에서 쌍곡공간의 콕세터 단체와 정규 타일링의 그래프이다. 반례 '한 점 더 붙인 줄'과 '양쪽에 두 점씩'의 그래프이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬은 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 양의 정부호는 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]]의 것이다.
$$
\gamma = \frac{1 + \sqrt{5}}{2}
$$
로 둔다. 다음이 성립한다.

1. ($\cos(\pi/5)$의 값) $\gamma^2 = \gamma + 1$, $\tfrac{3}{2} < \gamma < \tfrac{5}{3}$이고 $\cos(\pi/5) = \gamma/2$이다.
2. (부등식) $p, q \ge 1$이 정수이고 $n = p + q$이며, $M$이 크기가 $n$인 콕세터 행렬로서 $m(p, p + 1) = 5$이고, $1 \le i \le n - 1$, $i \ne p$이면 $m(i, i + 1) = 3$이며, $|i - j| \ge 2$이면 $m(i, j) = 2$라 하자. $M$이 양의 정부호이면
   $$
   \gamma^2 pq < (p + 1)(q + 1)
   $$
   이다.
3. (부등식의 해) $p, q \ge 1$인 정수 $p$, $q$가 (2)의 부등식을 만족하는 것은 정확히 $(p, q)$가 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(3, 1)$ 가운데 하나일 때이다.
:::

:::english
Put $\gamma=(1+\sqrt5)/2$.

1. $\gamma^2=\gamma+1$, $\frac32<\gamma<\frac53$ and $\cos(\pi/5)=\gamma/2$.
2. Let $p,q\ge1$, $n=p+q$, and let $M$ be the Coxeter matrix of size $n$ whose graph is the path $1,2,\dots,n$ with label $5$ on $\{p,p+1\}$ and label $3$ on the other edges. If $M$ is positive definite, then $\gamma^2pq<(p+1)(q+1)$.
3. For integers $p,q\ge1$ this inequality holds iff $(p,q)$ is one of $(1,1),(1,2),(2,1),(1,3),(3,1)$.
:::

## 직관

표가 $3$인 변으로만 이어진 줄은 꽤 길어도 괜찮습니다. 표가 $5$인 변은 두 단순근을 세게 벌려 놓습니다. 그 양쪽에 줄이 붙으면 줄마다 한 방향으로 뻗은 긴 벡터가 생기고, 두 긴 벡터가 표 $5$인 변에서 서로 부딪칩니다. 두 벡터의 내적은 길이의 곱보다 작아야 하는데, 줄이 길어지면 내적이 길이의 곱을 따라잡습니다.

줄마다 가장 불리한 벡터는 바깥 끝에서 $1$, $2$, $3$, $\dots$로 계수를 키워 가며 더한 것입니다. 표 $5$인 변 가까이에 무게를 실어 두는 셈입니다. 이 벡터 둘로 코시–슈바르츠 부등식을 쓰면 $p$와 $q$만 남은 부등식이 나옵니다. 양쪽이 모두 두 점 이상이면 이미 넘치고, 한쪽이 한 점이면 다른 쪽은 세 점까지 버팁니다.

황금비는 정오각형에서 옵니다. $\cos(\pi/5)$가 황금비의 반이기 때문입니다.

## 증명

:::idea
$u$를 왼쪽 줄의 단순근을 $1, 2, \dots, p$배로 더한 벡터, $v$를 오른쪽 줄의 단순근을 바깥에서부터 $1, 2, \dots, q$배로 더한 벡터라 합니다. $B(u, u)$, $B(v, v)$, $B(u, v)$가 모두 간단한 수이고, 등호가 없는 코시–슈바르츠 부등식이 원하는 부등식입니다.
:::

:::hint
$\cos(3\pi/5) = -\cos(2\pi/5)$를 $c = \cos(\pi/5)$의 식으로 써 보세요. 삼차식은 $c + 1$로 나누어집니다.
:::

:::proof
**(1)** $\gamma^2 = \tfrac{1 + 2\sqrt{5} + 5}{4} = \tfrac{3 + \sqrt{5}}{2} = \gamma + 1$이다. $2 < \sqrt{5} < \tfrac{7}{3}$이므로($4 < 5 < \tfrac{49}{9}$) $\tfrac{3}{2} < \gamma < \tfrac{5}{3}$이다.

$c = \cos(\pi/5)$라 하자. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)에서 $\cos 2x = 2(\cos x)^2 - 1$이고
$$
\begin{aligned}
\cos 3x &= \cos 2x \cos x - \sin 2x \sin x \\
&= (2(\cos x)^2 - 1)\cos x \\
&\quad - 2(1 - (\cos x)^2)\cos x \\
&= 4(\cos x)^3 - 3\cos x
\end{aligned}
$$
이다. $3\pi/5 = \pi - 2\pi/5$이므로 [[inverse-cosine|아크코사인]]의 (1)의 (iii)에 의해 $\cos(3\pi/5) = -\cos(2\pi/5)$이다. 곧 $4c^3 - 3c = 1 - 2c^2$이고
$$
\begin{aligned}
0 &= 4c^3 + 2c^2 - 3c - 1 \\
&= (c + 1)(4c^2 - 2c - 1)
\end{aligned}
$$
이다. $0 < \pi/5 < \pi/2$이므로 $c > 0$이다(아크코사인의 (1)의 (i), (iv)). 따라서 $4c^2 - 2c - 1 = 0$이고, 양수인 근은 $c = \tfrac{1 + \sqrt{5}}{4} = \gamma/2$이다.

**(2)** $M$의 형식을 $B$, 단순근을 $\alpha_1, \dots, \alpha_n$이라 하자([[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식]]). $B(\alpha_i, \alpha_i) = 1$이고, $i \ne p$이면 $B(\alpha_i, \alpha_{i+1}) = -\cos(\pi/3) = -\tfrac{1}{2}$이며, (1)에 의해 $B(\alpha_p, \alpha_{p+1}) = -\gamma/2$이고, $|i - j| \ge 2$이면 $B(\alpha_i, \alpha_j) = 0$이다. $M$이 양의 정부호이므로 $B$는 내적이다(양의 정부호 콕세터 그래프의 (2)).
$$
u = \sum_{i=1}^{p} i\alpha_i, \qquad v = \sum_{j=1}^{q} j\alpha_{n+1-j}
$$
로 두자. $u$에는 $\alpha_1, \dots, \alpha_p$만, $v$에는 $\alpha_{p+1}, \dots, \alpha_n$만 나오고 둘 다 $0$이 아니므로 $u$, $v$는 일차독립이다.
$$
\begin{aligned}
B(u, u) &= \sum_{i=1}^{p} i^2 \\
&\quad - \sum_{i=1}^{p-1} i(i + 1) \\
&= p^2 - \sum_{i=1}^{p-1} i \\
&= p^2 - \frac{(p-1)p}{2} \\
&= \frac{p(p+1)}{2}
\end{aligned}
$$
이다. $\alpha_n, \alpha_{n-1}, \dots, \alpha_{p+1}$도 잇따른 둘의 값이 $-\tfrac{1}{2}$인 줄이므로 같은 셈으로 $B(v, v) = \tfrac{q(q+1)}{2}$이다. $\alpha_i$($i \le p$)와 $\alpha_j$($j \ge p + 1$)의 값은 $i = p$, $j = p + 1$일 때만 $0$이 아니고, $u$에서 $\alpha_p$의 계수는 $p$, $v$에서 $\alpha_{p+1}$의 계수는 $q$이므로 $B(u, v) = -\tfrac{pq\gamma}{2}$이다. $u$, $v$가 일차독립이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)과 (3)에 의해 $B(u, v)^2 < B(u, u)B(v, v)$, 곧
$$
\frac{p^2q^2\gamma^2}{4} < \frac{p(p+1)q(q+1)}{4}
$$
이다. $\tfrac{pq}{4} > 0$으로 나누면 원하는 부등식이다.

**(3)** 부등식은 $p$와 $q$를 바꾸어도 그대로이므로 $p \le q$라 해도 된다.

$p \ge 2$이면 $\tfrac{(p+1)(q+1)}{pq} = \bigl(1 + \tfrac{1}{p}\bigr)\bigl(1 + \tfrac{1}{q}\bigr) \le \tfrac{9}{4}$인데, $\gamma^2 = \gamma + 1 > \tfrac{5}{2}$이므로 부등식이 성립하지 않는다.

$p = 1$이면 부등식은 $\gamma^2 q < 2(q + 1)$, 곧 $(\gamma - 1)q < 2$이다. $\gamma(\gamma - 1) = 1$이고 $\gamma > 0$이므로 이것은 $q < 2\gamma$와 같다. $3 < 2\gamma < \tfrac{10}{3}$이므로 이것을 만족하는 자연수는 정확히 $q = 1, 2, 3$이다.
:::

## 예시와 반례

:::example[세 가지 해를 셈해 보기]
$\gamma^2$은 약 $2.618$입니다. $(p, q) = (1, 1)$이면 $2.618 < 4$, $(1, 2)$이면 $5.236 < 6$, $(1, 3)$이면 $7.854 < 8$입니다. 마지막은 아슬아슬합니다. $(1, 4)$이면 $10.472$와 $10$을 견주게 되어 넘칩니다. 세 해는 $\mathrm{I}_2(5)$, $\mathrm{H}_3$, $\mathrm{H}_4$의 자리입니다.
:::

:::counterexample[한 점 더 붙인 줄]
표가 차례로 $5$, $3$, $3$, $3$인, 꼭짓점이 $5$개인 한 줄은 (2)와 (3)에 의해 양의 정부호가 아닙니다. 실제로 $u = \alpha_1$과 $v = \alpha_5 + 2\alpha_4 + 3\alpha_3 + 4\alpha_2$에서 $B(u, u)B(v, v) = 10$이고 $B(u, v)^2 = 4\gamma^2 > 10$입니다. $B$가 내적이면 있을 수 없는 일입니다.
:::

:::counterexample[양쪽에 두 점씩]
표가 $3$, $5$, $3$인 한 줄은 $(p, q) = (2, 2)$이고 $4\gamma^2 > 10 > 9$이므로 부등식에 어긋납니다. 가운데 표가 $4$이면 $\gamma$ 대신 $\sqrt{2}$가 들어가 $8 < 9$가 되고, 이것은 $\mathrm{F}_4$입니다.
:::

## 확인 질문

:::check[(2)는 부등식이 성립하면 양의 정부호라고 말할까요?]
아닙니다. (2)는 양의 정부호이면 부등식이 성립한다고만 말합니다. 두 벡터 $u$, $v$에서 모순이 없다는 것과 모든 벡터에서 값이 양수라는 것은 다른 말입니다.
:::

:::check[가운데 표가 3 이면 같은 방법이 무엇을 줄까요?]
$\cos(\pi/3) = \tfrac{1}{2}$이므로 $\gamma$ 자리에 $1$이 들어가 $pq < (p + 1)(q + 1)$이 됩니다. 이것은 언제나 참입니다. 표가 모두 $3$인 한 줄은 아무리 길어도 이 방법에 걸리지 않습니다.
:::
