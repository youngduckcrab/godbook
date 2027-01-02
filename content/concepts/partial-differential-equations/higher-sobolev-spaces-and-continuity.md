---
title: 더 높은 차수의 소볼레프 공간과 연속성
title_en: Higher Sobolev Spaces and Continuity
aliases: [고차 소볼레프 공간, 소볼레프 매장의 약한 꼴, 𝐇ᵏ(Ω), higher-order Sobolev spaces]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35B65"]
level: undergrad
summary: "약한 도함수를 k 번까지 잇달아 가질 수 있는 𝐋² 의 원소의 공간 𝐇ᵏ(Ω) 를 정하고 힐베르트 공간임을 보인다. 안쪽에서 약한 도함수를 n + k 번 가지면 그 원소는 k 번 연속미분가능한 함수가 준다. 모든 차수에서 그러면 매끄러운 함수가 준다. 차수 n + k 는 가장 작은 것이 아니다."
requires: [open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1, partial-differential-equation, k-times-continuously-differentiable, hilbert-space, product-and-change-of-variables-in-h1, fubini-theorem-on-a-box, indicator-function, smooth-bump-functions, local-approximation-in-h1, mollification-in-l2, uniformly-cauchy-sequence-of-maps, uniform-limit-of-continuous-maps, weak-derivatives-of-classical-functions, integral-on-an-open-set, sobolev-functions-on-an-interval]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p} spaces 절의 정의 sob_1st_wkp 와 그 다음 정리, sobolev.tex:14–58; Localized Sobolev Spaces 소절의 정의, sobolev.tex:1367–1388; Imbedding 절의 Sobolev's Lemma, sobolev.tex:3081–3091"
    checked: original
    note: "출처의 Sobolev's Lemma 는 ℝⁿ 전체에서 s > k + n/2 이면 k 번 연속미분가능하다는 더 강한 정리이고, 푸리에 변환으로 증명한다. 이 항목은 차수를 n + k 로 크게 잡는 대신 푸리에 변환 없이 부분적분과 코시–슈바르츠 부등식으로 증명한다. 국소적인 공간을 출처는 초함수로 정하고, 이 항목은 𝐋²(Ω) 의 원소 가운데서 정한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, Theorem 1.5 (p.6)"
    checked: original
    note: "지수 p 가 차원 n 보다 클 때 일차 소볼레프 공간의 원소가 연속이라는 것을 증명 없이 적는다. p = 2 이면 n = 1 인 경우만 여기에 들고, 이것이 (3)에서 n = 1, k = 0 인 경우이다. 이 항목은 p = 2 를 그대로 두고 차수를 올려 연속성을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_\eta$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}_ju$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다. 번호 열 $\alpha = (i_1, \dots, i_r)$와 $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. $k$는 $0$ 이상인 정수이다.

**공간 $\mathbf{H}^k(\Omega)$.** $\mathbf{H}^0(\Omega) = \mathbf{L}^2(\Omega)$로 두고, $u \in \mathbf{H}^1(\Omega)$이고 모든 $j$에서 $\mathsf{D}_ju \in \mathbf{H}^k(\Omega)$인 $u$ 전체의 집합을 $\mathbf{H}^{k+1}(\Omega)$로 쓴다. $k = 0$이면 이것은 앞의 $\mathbf{H}^1(\Omega)$이다. $u \in \mathbf{H}^k(\Omega)$이고 $\alpha = (i_1, \dots, i_r)$의 길이 $r$이 $k$ 이하이면 $\mathsf{D}_\alpha u = \mathsf{D}_{i_1}(\cdots(\mathsf{D}_{i_r}u)\cdots)$로 쓰고, $\mathsf{D}_\emptyset u = u$로 둔다. $u, v \in \mathbf{H}^k(\Omega)$에 대하여
$$
\langle u, v \rangle_{\mathbf{H}^k} = \sum_\alpha \langle \mathsf{D}_\alpha u, \mathsf{D}_\alpha v \rangle
$$
로 둔다. 합은 길이가 $k$ 이하인 모든 번호 열에 걸친다.

**안쪽의 공간.** $u \in \mathbf{L}^2(\Omega)$가, 폐포가 $\Omega$에 포함되는 콤팩트 집합인 모든 열린집합 $V$에서 $\operatorname{res}_Vu \in \mathbf{H}^k(V)$를 만족할 때 $u \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$로 쓴다.

다음이 성립한다.

1. (기본 성질)
   - (i) $\mathbf{H}^k(\Omega)$는 내적 $\langle \cdot, \cdot \rangle_{\mathbf{H}^k}$으로 [[hilbert-space|힐베르트 공간]]이다.
   - (ii) $u \in \mathbf{H}^k(\Omega)$이고 번호 열 $\beta$가 길이가 $k$ 이하인 번호 열 $\alpha$의 항의 순서를 바꾼 것이면 $\mathsf{D}_\beta u = \mathsf{D}_\alpha u$이다.
   - (iii) $V \subseteq \Omega$가 열린집합이고 $u \in \mathbf{H}^k(\Omega)$이면 $\operatorname{res}_Vu \in \mathbf{H}^k(V)$이고 $\mathsf{D}_\alpha\operatorname{res}_Vu = \operatorname{res}_V\mathsf{D}_\alpha u$이다. 따라서 $\mathbf{H}^k(\Omega) \subseteq \mathbf{H}^k_{\mathrm{loc}}(\Omega)$이다.
   - (iv) $\eta : \Omega \to \mathbb{R}$가 매끄럽고 $\eta$와 그 모든 편도함수 $\partial_\alpha\eta$가 유계이면, $u \in \mathbf{H}^k(\Omega)$일 때 $\mathsf{M}_\eta u \in \mathbf{H}^k(\Omega)$이다.
2. (값을 누르는 부등식) $v : \mathbb{R}^n \to \mathbb{R}$가 $n$번 연속미분가능하고 부피가 $\operatorname{vol}(R)$인 비퇴화 닫힌 상자 $R$ 밖에서 $0$이면, 모든 $x \in \mathbb{R}^n$에서
   $$
   |v(x)| \le \operatorname{vol}(R)^{1/2}\,\lVert \partial_1\cdots\partial_nv \rVert_{\mathbb{R}^n}
   $$
   이다.
3. (연속미분가능한 함수로 읽기) $u \in \mathbf{H}^{n+k}_{\mathrm{loc}}(\Omega)$이면 $k$번 연속미분가능한 함수 $f : \Omega \to \mathbb{R}$가 정확히 하나 있어, 폐포가 $\Omega$에 포함되는 콤팩트 집합인 모든 열린집합 $V$에서
   $$
   \operatorname{res}_Vu = J_V(f|_V)
   $$
   이다. 이때 $f \in \mathcal{R}^2(\Omega)$이고 $u = J_\Omega f$이며, 길이가 $k$ 이하인 모든 번호 열 $\alpha$와 이런 모든 $V$에서 $\mathsf{D}_\alpha(\operatorname{res}_Vu) = J_V(\partial_\alpha f|_V)$이다.
4. (모든 차수) 모든 $k$에서 $u \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$이면 $u = J_\Omega f$인 매끄러운 함수 $f \in \mathcal{R}^2(\Omega)$가 정확히 하나 있다.
5. (거꾸로) $f \in \mathcal{R}^2(\Omega)$가 $k$번 연속미분가능하면 $J_\Omega f \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open and let $k \ge 0$ be an integer.

**The space $\mathbf{H}^k(\Omega)$.** Put $\mathbf{H}^0(\Omega) = \mathbf{L}^2(\Omega)$, and let $\mathbf{H}^{k+1}(\Omega)$ be the set of all $u \in \mathbf{H}^1(\Omega)$ with $\mathsf{D}_ju \in \mathbf{H}^k(\Omega)$ for every $j$. For $k = 0$ this is the earlier $\mathbf{H}^1(\Omega)$. If $u \in \mathbf{H}^k(\Omega)$ and $\alpha = (i_1, \dots, i_r)$ has length $r \le k$, write $\mathsf{D}_\alpha u = \mathsf{D}_{i_1}(\cdots(\mathsf{D}_{i_r}u)\cdots)$, with $\mathsf{D}_\emptyset u = u$. For $u, v \in \mathbf{H}^k(\Omega)$ put
$$
\langle u, v \rangle_{\mathbf{H}^k} = \sum_\alpha \langle \mathsf{D}_\alpha u, \mathsf{D}_\alpha v \rangle,
$$
the sum running over all sequences of indices of length at most $k$.

**The interior space.** Write $u \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$ when $u \in \mathbf{L}^2(\Omega)$ and $\operatorname{res}_Vu \in \mathbf{H}^k(V)$ for every open $V$ whose closure is a compact subset of $\Omega$.

1. (Basic properties)
   - (i) $\mathbf{H}^k(\Omega)$ is a Hilbert space with $\langle \cdot, \cdot \rangle_{\mathbf{H}^k}$.
   - (ii) If $u \in \mathbf{H}^k(\Omega)$ and $\beta$ is a rearrangement of a sequence $\alpha$ of length at most $k$, then $\mathsf{D}_\beta u = \mathsf{D}_\alpha u$.
   - (iii) If $V \subseteq \Omega$ is open and $u \in \mathbf{H}^k(\Omega)$, then $\operatorname{res}_Vu \in \mathbf{H}^k(V)$ and $\mathsf{D}_\alpha\operatorname{res}_Vu = \operatorname{res}_V\mathsf{D}_\alpha u$. Hence $\mathbf{H}^k(\Omega) \subseteq \mathbf{H}^k_{\mathrm{loc}}(\Omega)$.
   - (iv) If $\eta : \Omega \to \mathbb{R}$ is smooth and $\eta$ and all $\partial_\alpha\eta$ are bounded, then $\mathsf{M}_\eta u \in \mathbf{H}^k(\Omega)$ for $u \in \mathbf{H}^k(\Omega)$.
2. (An inequality bounding values) If $v : \mathbb{R}^n \to \mathbb{R}$ is $n$ times continuously differentiable and zero off a nondegenerate closed box $R$ of volume $\operatorname{vol}(R)$, then for every $x \in \mathbb{R}^n$
   $$
   |v(x)| \le \operatorname{vol}(R)^{1/2}\,\lVert \partial_1\cdots\partial_nv \rVert_{\mathbb{R}^n}.
   $$
3. (Reading as a continuously differentiable function) If $u \in \mathbf{H}^{n+k}_{\mathrm{loc}}(\Omega)$, there is exactly one $k$ times continuously differentiable $f : \Omega \to \mathbb{R}$ such that for every open $V$ whose closure is a compact subset of $\Omega$
   $$
   \operatorname{res}_Vu = J_V(f|_V).
   $$
   Then $f \in \mathcal{R}^2(\Omega)$ and $u = J_\Omega f$, and $\mathsf{D}_\alpha(\operatorname{res}_Vu) = J_V(\partial_\alpha f|_V)$ for every $\alpha$ of length at most $k$ and every such $V$.
4. (All orders) If $u \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$ for every $k$, there is exactly one smooth $f \in \mathcal{R}^2(\Omega)$ with $u = J_\Omega f$.
5. (Conversely) If $f \in \mathcal{R}^2(\Omega)$ is $k$ times continuously differentiable, then $J_\Omega f \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$.
:::

## 직관

$\mathbf{H}^1$의 원소는 함수가 아니어도 된다는 것이 이 강의의 출발점이었습니다. 그렇다면 약한 도함수를 더 많이 가지면 어떨까요? 한 변수에서는 한 번이면 충분했습니다. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]에서 $\mathbf{H}^1$의 원소는 모두 연속함수가 줍니다. 여러 변수에서는 한 번으로 모자라지만, 충분히 여러 번 있으면 보통의 함수로 돌아옵니다.

까닭은 (2)에 있습니다. 상자 밖에서 $0$인 함수는 상자의 모서리에서 출발해 좌표마다 한 번씩 적분해 되찾을 수 있습니다. 그래서 값의 크기가, 좌표마다 한 번씩 미분한 함수의 적분으로 눌립니다. 적분은 $\mathbf{L}^2$의 노름으로 눌리므로, $\mathbf{L}^2$의 뜻으로 가까운 것이 점마다 가까운 것으로 바뀝니다.

이 정리는 미분방정식의 해가 보통의 해라는 것을 증명하는 마지막 단계에 쓰입니다. 방정식에서 약한 도함수를 하나씩 더 얻어 내고, 충분히 모이면 (3)이나 (4)로 함수를 얻습니다. $n + k$라는 차수는 가장 작은 것이 아닙니다. 출처의 정리에서는 $n/2 + k$보다 큰 차수이면 됩니다. 그러나 모든 차수를 얻을 수 있는 경우에는 이 차이가 중요하지 않습니다.

## 증명

:::idea
(3)은 점 하나의 둘레만 봅니다. 범프 함수를 곱해 $\mathbb{R}^n$ 전체의 원소 $w$로 만들고, 매끄럽게 한 함수 $w^{[\varepsilon]}$들의 차이에 (2)를 씁니다. 그러면 $\mathbf{L}^2$의 수렴이 고른 수렴으로 바뀝니다.
:::

:::hint
$w^{[\varepsilon]} - w^{[\varepsilon']}$뿐 아니라 길이가 $k$ 이하인 번호 열로 미분한 것에도 (2)를 쓰세요. 도함수의 극한이 극한의 도함수라는 것은 $\mathbf{L}^2$의 쪽에서 이미 알고 있는 사실로 얻을 수 있습니다.
:::

:::proof
**1의 증명.** (i) $k$에 대한 귀납법을 쓴다. $k = 0$은 𝐋² 공간의 완비성이다. $k$에서 참이라 하자. 정의에서
$$
\begin{aligned}
&\langle u, v \rangle_{\mathbf{H}^{k+1}} \\
&\quad = \langle u, v \rangle + \sum_{j=1}^{n} \langle \mathsf{D}_ju, \mathsf{D}_jv \rangle_{\mathbf{H}^k}
\end{aligned}
$$
이고 이것은 내적이다. $(u_m)$이 이 노름으로 코시 수열이면 $(u_m)$은 $\mathbf{L}^2(\Omega)$에서, $(\mathsf{D}_ju_m)$은 $\mathbf{H}^k(\Omega)$에서 코시 수열이므로 각각 $u$와 $w_j$로 수렴한다. 약한 도함수의 (4)의 (ii)에 의해 $\mathsf{D}_ju = w_j \in \mathbf{H}^k(\Omega)$이므로 $u \in \mathbf{H}^{k+1}(\Omega)$이고 $(u_m)$은 $u$로 수렴한다.

(ii) 이웃한 두 항을 바꾸는 일을 되풀이하면 어떤 순서로도 갈 수 있으므로, $\alpha = (\gamma, i, j, \gamma')$이고 $\beta = (\gamma, j, i, \gamma')$인 경우면 된다. $w = \mathsf{D}_{\gamma'}u$는 $\mathsf{D}_iw$, $\mathsf{D}_jw$, $\mathsf{D}_i(\mathsf{D}_jw)$를 가지므로 약한 도함수의 (6)에 의해 $\mathsf{D}_i(\mathsf{D}_jw) = \mathsf{D}_j(\mathsf{D}_iw)$이다.

(iii) 약한 도함수의 (5)의 (i)을 길이만큼 되풀이한다.

(iv) $k = 0$이면 분명하다. $k$에서 참이고 $u \in \mathbf{H}^{k+1}(\Omega)$이면 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $\mathsf{D}_j(\mathsf{M}_\eta u) = \mathsf{M}_\eta\mathsf{D}_ju + \mathsf{M}_{\partial_j\eta}u$이고, $\eta$와 $\partial_j\eta$가 모두 가정을 만족하므로 오른쪽은 귀납 가정에 의해 $\mathbf{H}^k(\Omega)$의 원소이다.

**2의 증명.** $R$의 $i$번째 좌표의 범위를 $[a_i, b_i]$라 하자. $g : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하고 $R$ 밖에서 $0$이면, $x \in R$에서 $i$번째 좌표를 $t$로 바꾼 점을 $x^{(i,t)}$로 쓸 때
$$
|g(x)| \le \int_{a_i}^{b_i} |\partial_ig(x^{(i,t)})|\,dt
$$
이다. $g$는 연속이고 $R$ 밖에서 $0$이므로 $g(x^{(i,a_i)}) = 0$이고, $g(x)$는 $\partial_ig(x^{(i,t)})$의 $a_i$에서 $x_i$까지의 적분이기 때문이다. 이것을 $v$와 $i = n$, $\partial_nv$와 $i = n - 1$의 차례로 $i = 1$까지 쓰고, 연속함수의 반복 적분을 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)로 모으면
$$
|v(x)| \le \int_R |\partial_1\cdots\partial_nv|
$$
이다. $x \notin R$이면 왼쪽은 $0$이다. 열린집합에서 제곱적분가능한 함수의 (1)의 부등식을 $|\partial_1\cdots\partial_nv|$와 $R$의 [[indicator-function|지시함수]]에 쓰면 결론을 얻는다.

**3의 증명.** 유일성: 이런 $f$와 $g$가 있으면, $\Omega$의 점마다 그 점을 중심으로 하고 폐포가 $\Omega$에 포함되는 열린 공 $V$에서 $J_V(f|_V) = J_V(g|_V)$이므로, 열린집합의 𝐋² 공간의 (2)의 (iii)에 의해 $V$에서 $f = g$이다.

*한 점의 둘레.* $p \in \Omega$이고 $C(p, 2r) \subseteq \Omega$, $r > 0$이라 하자. $V = B(p, 2r)$, $B = B(p, r)$로 둔다. $\chi$를 $C(p, r)$와 $B(p, 3r/2)$의 [[smooth-bump-functions|범프 함수]]라 하자. $\chi$와 그 모든 편도함수는 $C(p, 3r/2)$ 밖에서 $0$이므로 유계이고, (1)의 (iv)에 의해 $w_0 = \mathsf{M}_\chi\operatorname{res}_Vu \in \mathbf{H}^{n+k}(V)$이다. $K = C(p, 3r/2)$라 하면 $w_0$과 모든 $\mathsf{D}_\alpha w_0$을 $V - K$로 제한한 것은 $0$이다. [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (4)의 (i)을 되풀이하면 $w = \operatorname{ext}_{\mathbb{R}^n}w_0 \in \mathbf{H}^{n+k}(\mathbb{R}^n)$이고 $\mathsf{D}_\alpha w = \operatorname{ext}_{\mathbb{R}^n}\mathsf{D}_\alpha w_0$이다. $\chi$는 $B$에서 $1$이므로 $\operatorname{res}_Bw = \operatorname{res}_Bu$이다.

$0 < \varepsilon \le r/2$이면 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 $w^{[\varepsilon]}$은 매끄럽고, $\lVert x - p \rVert > 2r$이면 $C(x, \varepsilon)$이 $K$와 만나지 않으므로 $w^{[\varepsilon]}(x) = 0$이다. 따라서 $w^{[\varepsilon]}$은 $C(p, 2r)$를 포함하고 변의 길이가 모두 $4r$인 닫힌 상자 $R$ 밖에서 $0$이다. 안쪽 어림의 (1)에 의해 길이가 $n + k$ 이하인 번호 열 $\alpha$에서 $\partial_\alpha(w^{[\varepsilon]}) = (\mathsf{D}_\alpha w)^{[\varepsilon]}$이다. $\alpha$의 길이가 $k$ 이하이면 (2)에 의해, $0 < \varepsilon, \varepsilon' \le r/2$일 때 모든 $x$에서
$$
\begin{aligned}
&|\partial_\alpha w^{[\varepsilon]}(x) - \partial_\alpha w^{[\varepsilon']}(x)| \\
&\quad \le (4r)^{n/2}\,\lVert z^{[\varepsilon]} - z^{[\varepsilon']} \rVert_{\mathbb{R}^n}, \\
&z = \mathsf{D}_1\cdots\mathsf{D}_n\mathsf{D}_\alpha w
\end{aligned}
$$
이다. 𝐋² 의 원소를 매끄럽게 하기의 (2)에 의해 $J_{\mathbb{R}^n}z^{[\varepsilon]}$은 $z$로 수렴하므로 오른쪽은 $\varepsilon, \varepsilon' \to 0$일 때 $0$으로 간다. 그러므로 $\partial_\alpha w^{[1/m]}$은 $m$이 커질 때 어떤 연속함수 $f_\alpha : \mathbb{R}^n \to \mathbb{R}$로 고르게 수렴하고([[uniformly-cauchy-sequence-of-maps|고르게 코시인 사상의 열]]의 (4), [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)), $f_\alpha$도 $R$ 밖에서 $0$이다. 고른 수렴과 $R$ 밖에서 $0$이라는 것에서 $J_{\mathbb{R}^n}\partial_\alpha w^{[1/m]}$은 $J_{\mathbb{R}^n}f_\alpha$로 수렴하고, 그 극한은 $\mathsf{D}_\alpha w$이기도 하다. 곧 $\mathsf{D}_\alpha w = J_{\mathbb{R}^n}f_\alpha$이다.

$f_\emptyset$이 $k$번 연속미분가능하고 $\partial_\alpha f_\emptyset = f_\alpha$임을 보인다. $\alpha$의 길이가 $k$보다 작으면 $\mathsf{D}_j(J_{\mathbb{R}^n}f_\alpha) = \mathsf{D}_j\mathsf{D}_\alpha w = J_{\mathbb{R}^n}f_{(j, \alpha)}$이고 두 함수는 연속이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (iii)에 의해 모든 점에서 $\partial_jf_\alpha = f_{(j, \alpha)}$이다. $\alpha$의 길이에 대하여 되풀이하면 된다. $f_B = f_\emptyset|_B$라 하면 $\operatorname{res}_Bu = J_Bf_B$이다.

*이어 붙이기.* 위와 같은 두 공 $B$, $B'$에서 $f_B$와 $f_{B'}$은 $B \cap B'$에서 같은 원소를 주는 연속함수이므로 거기서 같다. 그러므로 각 $B$에서 $f_B$인 함수 $f : \Omega \to \mathbb{R}$가 정해지고, $k$번 연속미분가능하다. $V$가 열린집합이고 $\overline{V}$가 $\Omega$에 포함되는 콤팩트 집합이면 $f$와 $\partial_\alpha f$는 $V$에서 유계인 연속함수이므로 $\mathcal{R}^2(V)$의 원소이다. 위의 공 $B$마다 $\operatorname{res}_Vu$와 $J_V(f|_V)$를 $V \cap B$로 제한한 것이 같으므로 국소성(𝐋² 에서의 제한과 영 연장의 (4))에 의해 $\operatorname{res}_Vu = J_V(f|_V)$이다. $\mathsf{D}_\alpha\operatorname{res}_Vu$와 $J_V(\partial_\alpha f|_V)$도 같은 방법으로 비교한다.

*전체에서.* $f$는 연속이므로 상자마다 적분가능하다. $\Omega$에 포함되는 조르당 가측인 콤팩트 집합 $K$마다, $K$를 품고 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$가 있으므로 $\int_Kf^2 \le \lVert \operatorname{res}_Vu \rVert^2 \le \lVert u \rVert^2$이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 정의에서 $\int_\Omega f^2 \le \lVert u \rVert^2 < \infty$이고 $f \in \mathcal{R}^2(\Omega)$이다. 다시 국소성에 의해 $u = J_\Omega f$이다.

**4의 증명.** (3)을 $k$마다 쓰면 $k$번 연속미분가능한 $f_k \in \mathcal{R}^2(\Omega)$가 있어 $u = J_\Omega f_k$이다. 모두 연속이고 같은 원소를 주므로 $f_k$들은 한 함수이고, 이 함수는 모든 $k$에서 $k$번 연속미분가능하므로 매끄럽다. 유일성도 같은 까닭이다.

**5의 증명.** $V$가 정의의 것이면 길이가 $k$ 이하인 모든 $\alpha$에서 $\partial_\alpha f$는 $\overline{V}$에서 유계이므로 $\partial_\alpha f|_V \in \mathcal{R}^2(V)$이다. 이미 아는 함수의 약한 도함수의 (1)의 (i)을 되풀이하면 $\mathsf{D}_\alpha J_V(f|_V) = J_V(\partial_\alpha f|_V)$이다.
:::

## 예시와 반례

:::example[한 변수에서 (3)]
$n = 1$이면 (3)은 $\mathbf{H}^{1+k}_{\mathrm{loc}}(\Omega)$의 원소를 $k$번 연속미분가능한 함수가 준다는 말입니다. $k = 0$이고 $\Omega = (a, b)$일 때 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)가 말하는 연속함수를 $(a, b)$로 제한한 것과 같은 함수입니다. $n = 1$, $k = 0$에서는 차수 $n + k = 1$을 $0$으로 줄일 수 없습니다. $\mathbf{H}^0 = \mathbf{L}^2$의 원소 가운데에는 뛰는 함수가 주는 것이 있고, 연속함수는 그것을 주지 못합니다.
:::

:::counterexample[평면에서는 일차로 모자란다]
$n = 2$, $\Omega = B(0, 1/2)$이고 $x \ne 0$에서 $f(x) = (\ln(1/\lVert x \rVert))^{1/3}$이라 합니다. 자연수 $m$에 대하여 $f$와 $m$ 가운데 작은 값을 갖고 $0$에서 $m$인 함수를 $f_m$이라 하면 $f_m$은 유계인 연속함수이고, 기울기는 $f < m$인 곳에서만 $0$이 아닙니다. $s = \ln(1/\lVert x \rVert)$로 바꾸어 셈하면 $m < m'$일 때
$$
\begin{aligned}
&\lVert \mathsf{D}(J_\Omega f_{m'} - J_\Omega f_m) \rVert^2 \\
&\quad \le \frac{2\pi}{9}\int_{m^3}^{\infty} s^{-4/3}\,ds = \frac{2\pi}{3m}
\end{aligned}
$$
입니다. $\mathbf{L}^2(\Omega)$의 노름도 함께 작아지므로 $J_\Omega f_m$은 $\mathbf{H}^1(\Omega)$에서 어떤 $u$로 수렴합니다. $0$을 뺀 곳의 작은 공에서 $u$는 $f$가 줍니다. 그래서 $u = J_\Omega g$인 연속함수 $g : \Omega \to \mathbb{R}$가 있다면 $x \ne 0$에서 $g(x) = f(x)$여야 하는데, $f$는 $0$의 둘레에서 유계가 아니어서 모순입니다.
:::

:::example[(2)의 부등식을 셈해 보기]
$n = 1$, $R = [-1, 1]$이고 $[-1, 1]$에서 $v(t) = (1 - t^2)^2$, 밖에서 $0$이라 합니다. $v$는 연속미분가능하고 $v'(t) = -4t(1 - t^2)$입니다. $\lVert v' \rVert_{\mathbb{R}}^2 = 16\int_{-1}^{1} t^2(1 - t^2)^2\,dt = \frac{256}{105}$이므로 (2)의 오른쪽은 $(2 \cdot \frac{256}{105})^{1/2}$으로 약 $2.21$이고, $|v|$의 가장 큰 값은 $1$입니다.
:::

## 확인 질문

:::check[평면의 열린집합에서 연속함수를 얻으려면 (3)에 의하면 몇 번의 약한 도함수가 있으면 되는가?]
$n = 2$, $k = 0$이므로 두 번이면 됩니다. 앞의 반례는 한 번으로는 모자란다는 것을 보입니다.
:::

:::check[u ∈ 𝐇²_loc(Ω) 이지만 𝐇²(Ω) 에는 들지 않는 원소가 있는가?]
있습니다. $n = 1$, $\Omega = (0, 1)$이고 $f(t) = \sqrt{t}$라 합니다. $f$는 유계이고 매끄러우므로 (5)에 의해 모든 $k$에서 $J_\Omega f \in \mathbf{H}^k_{\mathrm{loc}}(\Omega)$입니다. 그러나 $f'(t)^2 = \frac{1}{4t}$의 적분이 $\infty$이므로 $J_\Omega f$는 $\mathbf{H}^1(\Omega)$에도 들지 않습니다.
:::
