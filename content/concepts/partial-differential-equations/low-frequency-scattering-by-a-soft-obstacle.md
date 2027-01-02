---
title: 진동수가 낮을 때의 산란과 용량
title_en: Low-Frequency Scattering and Capacity
aliases: [부드러운 물체의 낮은 진동수 산란, 산란 단면적과 용량, 긴 파장의 극한, low-frequency scattering by a soft obstacle, long-wave limit of scattering, scattering and capacity]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "31B15", "76Q05"]
level: grad
summary: 파장이 부드러운 물체보다 훨씬 길면 산란파가 물체의 평형 퍼텐셜에 가까워지고, 진폭과 산란 단면적이 물체의 용량만으로 정해지는 값으로 간다는 것을 오차의 크기와 함께 증명한다.
requires: [scattering-amplitude-and-cross-sections, optical-theorem-for-acoustic-scattering, combined-field-integral-equation, single-layer-potential, double-layer-potential, exterior-dirichlet-problem, exterior-cone-condition, bounded-domain-with-smooth-boundary, scattering-by-a-hard-sphere]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (38)–(39) p.153"
    checked: original
    note: "값이 표면에서 0 인 공에서 파장이 길 때의 단면적이 4πR² 이고 이것이 그림자의 넷 배라는 것을 견주었다. 양자역학의 말로 적혀 있다. 일반 물체의 (1), (3), (4)와 그 증명은 이 사이트에서 썼다."
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 정리 2.3 pp.7–8"
    checked: original
    note: "공간의 바깥 디리클레 문제의 해를 파수가 0 일 때까지 통하는 결합된 층 퍼텐셜로 적는 정리이다. 경계와 자료는 횔더 연속인 미분을 갖는 것이고 층 퍼텐셜의 부호가 이 사이트와 다르다. 여기서는 같은 생각을 이 사이트의 결합 적분방정식으로 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "33.7절 식 (33.43)–(33.44) p.174"
    checked: original
    note: "값이 표면에서 0 인 작은 공의 단면적이 4πa² 이고 고전역학의 값의 네 배라는 것을 0차의 위상 이동에서 얻는다. (1)을 공에 쓴 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $D \subset \mathbb{R}^3$은 공집합이 아닌 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E = \mathbb{R}^3 - \overline{D}$는 연결이며 $K = \overline{D}$이다. $k > 0$마다 부드러운 벽을 가진 물체 $D$의 평면파 $\mathsf{p}_d$에 대한 산란파를 $u^s$, 그 진폭과 단면적을 $A$, $\Sigma_{\mathrm{sc}}$라 한다([[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]). $u_K$는 $K$의 평형 퍼텐셜, $\mathfrak{c}(K)$는 용량이고 [[exterior-dirichlet-problem|바깥 디리클레 문제]]의 것이다. 곧 $u_K$는 $E$에서 조화이고 $\partial D$에서 $1$이며 먼 곳에서 $0$으로 가고, $\mathfrak{c}(K) = 4\pi\lim_{\lVert x \rVert \to \infty}\lVert x \rVert u_K(x)$이다. 다음이 성립한다.

1. (**낮은 진동수의 극한**) $D$만으로 정해지는 $C$가 있어, $0 < k \le 1$인 모든 $k$와 모든 $x \in \overline{E}$, $\hat{x}, d \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &|u^s(x) + u_K(x)| \le Ck, \\
   &\Bigl|A(\hat{x}, d) + \frac{\mathfrak{c}(K)}{4\pi}\Bigr| \le Ck, \\
   &\Bigl|\Sigma_{\mathrm{sc}}(d) - \frac{\mathfrak{c}(K)^2}{4\pi}\Bigr| \le Ck
   \end{aligned}
   $$
   이다.
2. (**공**) $D = B(p, a)$이면 $\mathfrak{c}(K) = 4\pi a$이고, $k \to 0+$일 때 $A \to -a$, $\Sigma_{\mathrm{sc}} \to 4\pi a^2$이다. 그림자의 넓이 $\pi a^2$의 네 배이다.
3. (**크기의 어림**) $\Sigma_0(D) = \lim_{k \to 0+}\Sigma_{\mathrm{sc}}(d)$로 쓰자. $D'$도 같은 가정을 만족하고 $D \subseteq D'$이면 $\Sigma_0(D) \le \Sigma_0(D')$이다. 특히 $B(p, \rho) \subseteq D \subseteq B(p', \rho')$이면
   $$
   4\pi\rho^2 \le \Sigma_0(D) \le 4\pi\rho'^2
   $$
   이다.
4. (**용량만 남는다**) 모양이 달라도 용량이 같은 두 물체에서 $A$와 $\Sigma_{\mathrm{sc}}$의 극한은 같다. 또 $k \to 0+$일 때
   $$
   \frac1k\operatorname{Im}A(d, d) \to \Bigl(\frac{\mathfrak{c}(K)}{4\pi}\Bigr)^2
   $$
   이다.
:::

:::english
The space dimension is $3$. Let $D \subset \mathbb{R}^3$ be a nonempty bounded open set with smooth boundary whose exterior $E = \mathbb{R}^3 - \overline{D}$ is connected, and let $K = \overline{D}$. For $k > 0$ let $u^s$ be the wave scattered by the sound-soft obstacle $D$ for the plane wave $\mathsf{p}_d$, and $A$, $\Sigma_{\mathrm{sc}}$ its amplitude and cross section. Let $u_K$ be the equilibrium potential and $\mathfrak{c}(K)$ the capacity of $K$ from the item on the exterior Dirichlet problem: $u_K$ is harmonic in $E$, equals $1$ on $\partial D$ and tends to $0$ far away, and $\mathfrak{c}(K) = 4\pi\lim_{\lVert x \rVert \to \infty}\lVert x \rVert u_K(x)$. The following hold.

1. (**The low-frequency limit**) There is a $C$ determined by $D$ alone such that for all $0 < k \le 1$, $x \in \overline{E}$ and $\hat{x}, d \in \mathbb{S}^2$
   $$
   \begin{aligned}
   &|u^s(x) + u_K(x)| \le Ck, \\
   &\Bigl|A(\hat{x}, d) + \frac{\mathfrak{c}(K)}{4\pi}\Bigr| \le Ck, \\
   &\Bigl|\Sigma_{\mathrm{sc}}(d) - \frac{\mathfrak{c}(K)^2}{4\pi}\Bigr| \le Ck .
   \end{aligned}
   $$
2. (**Balls**) For $D = B(p, a)$ we have $\mathfrak{c}(K) = 4\pi a$, and as $k \to 0+$, $A \to -a$ and $\Sigma_{\mathrm{sc}} \to 4\pi a^2$, four times the area $\pi a^2$ of the shadow.
3. (**Size**) Write $\Sigma_0(D) = \lim_{k \to 0+}\Sigma_{\mathrm{sc}}(d)$. If $D'$ satisfies the same hypotheses and $D \subseteq D'$, then $\Sigma_0(D) \le \Sigma_0(D')$. In particular, if $B(p, \rho) \subseteq D \subseteq B(p', \rho')$, then
   $$
   4\pi\rho^2 \le \Sigma_0(D) \le 4\pi\rho'^2 .
   $$
4. (**Only the capacity remains**) Two bodies of different shape but equal capacity have the same limits of $A$ and $\Sigma_{\mathrm{sc}}$. Moreover, as $k \to 0+$,
   $$
   \frac1k\operatorname{Im}A(d, d) \to \Bigl(\frac{\mathfrak{c}(K)}{4\pi}\Bigr)^2 .
   $$
:::

## 직관

바다의 긴 너울이 작은 말뚝을 지날 때, 말뚝의 둘레에서는 물이 한꺼번에 올라갔다 내려갑니다. 파장이 물체보다 훨씬 길면 물체는 파동의 마루와 골을 구별하지 못하고, 어디에서나 같은 값이 천천히 오르내리는 것만 봅니다.

그러므로 물체 가까이에서 들어오는 파동은 상수 $1$이고, 부드러운 벽은 표면의 전체 값을 $0$으로 만들려고 $-1$을 내보냅니다. $k$가 $0$에 가까우면 헬름홀츠 방정식은 라플라스 방정식에 가까우므로, 산란파는 표면에서 $-1$이고 먼 곳에서 $0$인 조화함수, 곧 평형 퍼텐셜에 음의 부호를 붙인 것입니다.

멀리에서 이 함수는 $-\frac{\mathfrak{c}(K)}{4\pi r}$입니다. 물체의 생김새는 모두 사라지고 수 하나가 남습니다. 어느 방향으로 비추어도, 어느 방향에서 재어도 같습니다. 긴 파장의 소리로는 물체의 모양을 알 수 없다는 뜻입니다.

단면적이 그림자의 네 배라는 것이 이상하게 들릴 수 있습니다. 그림자의 넓이는 파동이 곧게 나아갈 때의 말입니다. 긴 파동은 물체를 감싸고 돌아 뒤쪽 표면에도 닿습니다. 공에서 나온 $4\pi a^2$은 마침 표면 전체의 넓이이지만, 다른 모양에서는 표면의 넓이가 아니라 용량이 답을 정합니다.

## 증명

:::idea
산란파를 결합 적분방정식의 밀도로 적는다. 그 작용소는 $k = 0$에서도 가역이고 $k$에 대하여 연속이므로, 밀도와 퍼텐셜에서 $k$를 $0$으로 보낼 수 있다. $k = 0$의 해가 $-u_K$이다.
:::

:::hint[1]
$\psi_k = -T_k^{-1}(\mathsf{p}_d|_{\partial D})$와 $\psi_0 = -T_0^{-1}1$의 차를 $k$의 상수배로 어림한다.
:::

:::hint[2]
$\operatorname{DL}_0\psi - i\eta\operatorname{SL}_0\psi$는 $k = 0$의 바깥 문제의 해이므로 경계값으로 어림할 수 있다. $r$를 곱해 먼 곳으로 보내면 $\int\psi\,d\sigma$가 남는다.
:::

:::proof
$E$의 경계는 $\partial D$이다. 경계가 매끄러운 유계 열린집합의 (4)에 의해 $\partial D$의 점마다 그 점을 품고 $\overline{D}$에 포함되는, 반지름이 양수인 닫힌 공이 있다. 그러므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (i)과 (2)에 의해 모든 경계점은 $E$의 정칙인 경계점이고, $u_K$와 $\mathfrak{c}(K)$가 정해진다.

**1의 증명.** $\eta = 1$로 두고 [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 $T_k = \frac12i_X + \operatorname{Dl}_k - i\operatorname{Sl}_k$를 쓴다. $C_1, C_2, \dots$는 $D$만으로 정해지는 수이고 $0 < k \le 1$이다. $\overline{D} \subset B(0, R)$인 $R$를 고정한다.

(밀도) $\psi_k = -T_k^{-1}(\mathsf{p}_d|_{\partial D})$, $\psi_0 = -T_0^{-1}1$로 두면
$$
\begin{aligned}
&\psi_k - \psi_0 = -T_k^{-1}(\mathsf{p}_d - 1) \\
&\quad + T_k^{-1}(T_k - T_0)T_0^{-1}1
\end{aligned}
$$
이다. $\partial D$에서 $|\mathsf{p}_d - 1| \le kR$이고, 그 항목의 (4)에 의해 $\lVert T_k - T_0 \rVert_{\mathrm{op}} \le C_1k$이고 $\lVert T_k^{-1} \rVert_{\mathrm{op}} \le C_2$이다. 그러므로 $\lVert \psi_k - \psi_0 \rVert_\infty \le C_3k$이고 $\lVert \psi_k \rVert_\infty \le C_4$이다.

($k = 0$의 해) $E$에서 $u_0 = \operatorname{DL}_0\psi_0 - i\operatorname{SL}_0\psi_0$으로 두면, 그 항목의 (2)에 의해 $u_0$은 $k = 0$일 때의 경계값 $-1$의 바깥 문제의 해이다. $-u_K$도 그 해이므로 유일성에서 $u_0 = -u_K$이다.

(퍼텐셜) $E$에서 $u^s = \operatorname{DL}_k\psi_k - i\operatorname{SL}_k\psi_k$이므로
$$
\begin{aligned}
&u^s + u_K \\
&\ = (\operatorname{DL}_k - \operatorname{DL}_0)\psi_k \\
&\quad - i(\operatorname{SL}_k - \operatorname{SL}_0)\psi_k \\
&\quad + (\operatorname{DL}_0 - i\operatorname{SL}_0)(\psi_k - \psi_0)
\end{aligned}
$$
이다. [[single-layer-potential|단일층 퍼텐셜]]의 (4)에 의해 첫 두 항의 절댓값은
$$
|\partial D|\Bigl(\frac{k^2}{8\pi} + \frac{k}{4\pi}\Bigr)C_4
$$
이하이다. 셋째 항은 경계값이 $T_0(\psi_k - \psi_0)$인 $k = 0$의 바깥 문제의 해이므로 결합 적분방정식의 항목의 (2)에 의해 $C_5\lVert \psi_k - \psi_0 \rVert_\infty$ 이하이다. 따라서 $E$에서 첫 부등식이 성립하고, $u^s$와 $u_K$는 $\overline{E}$에서 연속이므로 $\overline{E}$에서도 그렇다.

(진폭) 그 항목의 (3)에서
$$
\begin{aligned}
&A(\hat{x}, d) = \frac{1}{4\pi}\int_{\partial D} \\
&\ \bigl(-ik\langle \hat{x}, \nu \rangle - i\bigr)e^{-ik\langle \hat{x}, y \rangle} \\
&\qquad \cdot \psi_k(y)\,d\sigma(y)
\end{aligned}
$$
이므로, $|e^{-ik\langle \hat{x}, y \rangle} - 1| \le kR$에 의해
$$
\Bigl|A(\hat{x}, d) + \frac{i}{4\pi}\int_{\partial D}\psi_0\,d\sigma\Bigr| \le C_6k
$$
이다. 한편 $\lVert x \rVert \to \infty$일 때 $\lVert x \rVert\operatorname{DL}_0\psi_0(x) \to 0$이고([[double-layer-potential|이중층 퍼텐셜]]의 (1)), $y \in \partial D$에 대하여 고르게 $\frac{\lVert x \rVert}{\lVert x - y \rVert} \to 1$이므로
$$
\lVert x \rVert u_0(x) \to -\frac{i}{4\pi}\int_{\partial D}\psi_0\,d\sigma
$$
이다. 왼쪽의 극한은 $-\frac{\mathfrak{c}(K)}{4\pi}$이다. 둘째 부등식이 나온다.

(단면적) $|A|$는 $0 < k \le 1$에서 유계이므로 $\bigl||A|^2 - (\frac{\mathfrak{c}(K)}{4\pi})^2\bigr| \le C_7k$이고, $\mathbb{S}^2$에서 적분하면 셋째 부등식이다.

**2의 증명.** 바깥 디리클레 문제의 (3)의 (iv)에 의해 $\mathfrak{c}(C(p, a)) = 4\pi a$이다. (1)에 넣는다.

**3의 증명.** (1)에서 $\Sigma_0(D) = \frac{\mathfrak{c}(\overline{D})^2}{4\pi}$이고, 용량은 음이 아니며 바깥 디리클레 문제의 (3)의 (ii)에 의해 포함관계에 대하여 단조이다. 공에서는 (2)를 쓴다.

**4의 증명.** 첫 주장은 (1)이다. 부드러운 벽은 흡수하지 않으므로 [[optical-theorem-for-acoustic-scattering|광학 정리]]의 (1)에서
$$
\frac1k\operatorname{Im}A(d, d) = \frac{\Sigma_{\mathrm{sc}}(d)}{4\pi}
$$
이고 (1)의 셋째 부등식을 쓴다.
:::

## 예시와 반례

:::example[공에서 극한에 다가가는 빠르기]
반지름이 $1$인 부드러운 공의 급수를 더하면 다음과 같습니다.

| $k$ | $\Sigma_{\mathrm{sc}}/(4\pi)$ | 앞쪽 진폭 $A(d, d)$ |
|---|---|---|
| $1$ | $0.8456$ | $-1.1688 + 0.8456i$ |
| $0.5$ | $0.9353$ | $-1.0660 + 0.4676i$ |
| $0.1$ | $0.9967$ | $-1.0033 + 0.0997i$ |
| $0.01$ | $0.99997$ | $-1.0000 + 0.0100i$ |

진폭의 실수부는 $-1$로, 허수부를 $k$로 나눈 값은 $1$로 갑니다. 허수부가 $k$에 비례하므로 (1)의 진폭의 오차를 $k$보다 빠르게 줄어든다고 할 수는 없습니다.
:::

:::example[모서리를 깎은 정육면체]
변의 길이가 $1$인 열린 정육면체 안에 있고 그 중심의 반지름 $\frac12$인 공을 품는, 경계가 매끄럽고 바깥이 연결인 물체를 생각합시다. 정육면체는 반지름이 $\frac{\sqrt3}{2}$인 공 안에 있으므로 (3)에서 $\pi \le \Sigma_0(D) \le 3\pi$입니다. 모서리를 아무리 조금 깎아도 이 어림은 같습니다. 정육면체 자체는 경계가 매끄럽지 않아서 이 정리를 바로 쓸 수 없습니다.
:::

:::counterexample[단단한 물체에서는 거짓이다]
벽을 단단한 벽으로 바꾸면 극한이 전혀 다릅니다. [[scattering-by-a-hard-sphere|단단한 공]]의 단면적은 $ka \to 0$일 때 $\frac{7\pi}{9}k^4a^6$의 크기로 $0$으로 갑니다. 반지름이 $1$이고 $k = 0.1$이면 부드러운 공은 $12.5$이고 단단한 공은 $0.00024$입니다. 단단한 벽은 상수인 파동을 이미 만족시키므로 내보낼 것이 거의 없습니다.
:::

:::counterexample[부피에 비례하지 않는다]
물체가 클수록 많이 산란한다고 해서 $\Sigma_0$이 부피에 비례하는 것은 아닙니다. 반지름이 $a$인 공에서 부피는 $a^3$에 비례하지만 용량은 $a$에, $\Sigma_0$은 $a^2$에 비례합니다. 공의 부피를 $8$배로 늘리면 $\Sigma_0$은 $4$배가 됩니다.
:::

## 확인 질문

:::check[낮은 진동수의 산란을 모든 방향에서 재면 물체의 모양을 알 수 있나요?]
극한의 값에서는 용량 하나만 알 수 있습니다. 같은 용량을 가진 물체는 모두 같은 극한을 줍니다. 모양은 $k$가 커질 때의 보정항이나 높은 진동수의 자료에서 찾아야 합니다.
:::

:::check[극한의 진폭이 음수인 까닭은 무엇인가요?]
부드러운 벽은 표면에서 전체 값을 $0$으로 만들어야 하므로 들어온 값 $1$을 지우는 $-1$을 내보냅니다. 그 부호가 먼 곳까지 그대로 갑니다.
:::
