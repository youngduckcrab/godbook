---
title: 교환가능한 열의 강법칙
title_en: Strong Law of Large Numbers for Exchangeable Sequences
aliases: ["교환가능한 확률변수열", "교환가능", "교환 가능한 열의 큰 수의 법칙", "exchangeable sequence", "exchangeability", "strong law for exchangeable random variables"]
kind: theorem
field: probability
msc: ["60G09", "60F15", "60G42"]
level: grad
summary: "유한 개의 번호를 바꾸어도 결합분포가 변하지 않는 확률변수열에서 함수값의 평균이 거의 확실히, 그리고 L¹ 수렴하고 극한이 교환가능 σ-대수에 대한 조건부 기댓값의 판임을 증명한다. 앞쪽 평균이 역방향 마팅게일이라는 것을 쓰며, 독립이고 같은 분포를 갖는 열에서는 강법칙의 다른 증명이 된다."
requires: [probability-space, law-of-a-random-variable, independence-of-sigma-algebras, independence-and-product-measures, kolmogorov-extension-theorem, hewitt-savage-zero-one-law, pi-lambda-theorem, conditional-expectation-given-a-sigma-algebra, backward-martingale-convergence, lp-seminorm-on-a-probability-space, l1-seminorm, operations-on-measurable-functions, dominated-convergence-theorem-for-integrals, linearity-of-the-measure-integral, polya-urn]
proof: full
sources:
  - ref: potaptchik-roy-schrittesser-de-finetti
    loc: "1절의 정의 (p.1), 2절 첫 문단 (p.3), Theorem 2.1 (p.4)"
    checked: original
    note: "교환가능의 정의와, 적분가능한 교환가능 열의 평균이 교환가능 σ-대수에 대한 조건부 기댓값으로 거의 확실히 수렴한다는 정리의 출처이다. 출처는 표준적인 결과라고 적고 증명을 다른 문헌에 맡긴다. 2절 첫 문단은 'elementary martingale methods' 로 증명할 수 있다고 한다. 이 항목은 역방향 마팅게일의 수렴을 쓰고, 조건부 기댓값을 주어진 것으로 놓지 않고 평균의 극한으로 만든다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8.1절 Theorem 8.8 (p.120–121)"
    checked: original
    note: "출처는 독립이고 같은 분포를 갖는 적분가능한 열에서, 처음 n개의 평균이 줄어드는 σ-대수에 대한 조건부 기댓값임을 보이고 역방향 마팅게일의 수렴과 콜모고로프의 0–1 법칙으로 강법칙을 증명한다. 이 항목은 합이 아니라 번호의 치환에 변하지 않는 사건으로 σ-대수를 잡고, 극한이 상수라는 것을 휴잇–새비지의 0–1 법칙에서 얻는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.2절 Exercise 11 (p.174)"
    checked: original
    note: "흰 공과 검은 공 하나씩으로 시작하는 폴리아 항아리에서 검은 공의 비율이 0 이나 1 이 아니라 [0, 1] 위의 고른 분포로 간다는 것을, 앞면의 확률을 고르게 뽑은 동전과 견주어 설명하라는 문제이다. 폴리아 항아리의 예시와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 기댓값 $\mathbb{E}(X; A)$, 분산, 거의 확실한 수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, $(X_1, \dots, X_n)$의 분포와 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이며, 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 실수열의 공간 $\mathbb{R}^{\mathbb{N}}$과 $\mathcal{B}_\infty$는 [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 것이고, 유한 치환, 대칭집합, $(X_n)$의 σ-대수 $\mathcal{E}_n$과 교환가능 σ-대수 $\mathcal{E}_\infty$는 [[hewitt-savage-zero-one-law|휴잇–새비지의 0–1 법칙]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이다. 아래에서 $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 확률변수열이고 $k$, $n$은 자연수이다.

**교환가능.** 모든 $n$과 $\{1, \dots, n\}$에서 자신으로 가는 모든 전단사 $\sigma$에서 $(X_{\sigma(1)}, \dots, X_{\sigma(n)})$의 분포가 $(X_1, \dots, X_n)$의 분포와 같을 때 $(X_n)$이 **교환가능하다**(exchangeable)고 한다.

**평균의 극한.** 보렐 가측함수 $f : \mathbb{R} \to \mathbb{R}$에 대하여
$$
A_n^f = \frac{1}{n}\sum_{i=1}^{n} f(X_i)
$$
로 두고, $(A_n^f(\omega))$가 실수로 수렴하면 그 극한, 아니면 $0$을 값으로 하는 함수를 $V_f$로 쓴다.

다음이 성립한다. (2), (3), (5)에서 $(X_n)$은 교환가능하다.

1. (교환가능한 열)
   - (i) $(X_n)$이 교환가능한 것은 정확히 모든 유한 치환 $\sigma$와 모든 $E \in \mathcal{B}_\infty$에서 $P((X_{\sigma(i)}) \in E) = P((X_i) \in E)$일 때이다.
   - (ii) $(X_n)$이 독립이고 모든 $X_n$이 같은 분포를 가지면 교환가능하다.
   - (iii) $(X_n)$이 교환가능하고 $i_1, \dots, i_k$가 서로 다른 자연수이면 $(X_{i_1}, \dots, X_{i_k})$의 분포는 $(X_1, \dots, X_k)$의 분포와 같다. $g : \mathbb{R}^k \to \mathbb{R}$가 보렐 가측이고 $g(X_1, \dots, X_k)$가 적분가능하며 $i_1, \dots, i_k$가 모두 $n$ 이하이면, 모든 $A \in \mathcal{E}_n$에서
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(g(X_{i_1}, \dots, X_{i_k}); A\bigr) \\
     &\quad = \mathbb{E}\bigl(g(X_1, \dots, X_k); A\bigr)
     \end{aligned}
     $$
     이다.
2. (평균은 판이다) $f$가 보렐 가측이고 $f(X_1)$이 적분가능하면 모든 $n$에서 $A_n^f$는 $f(X_1)$의 $\mathcal{E}_n$-판이다.
3. (**교환가능한 열의 강법칙**) $f$가 보렐 가측이고 $f(X_1)$이 적분가능하면 $(A_n^f)$는 $V_f$로 거의 확실히, 그리고 L¹ 수렴하고, $V_f$는 $f(X_1)$의 $\mathcal{E}_\infty$-판이다. 특히 $\mathbb{E}(V_f) = \mathbb{E}(f(X_1))$이다.
4. (독립인 경우) $(X_n)$이 독립이고 모든 $X_n$이 같은 분포를 가지며 $f(X_1)$이 적분가능하면 거의 확실히 $V_f = \mathbb{E}(f(X_1))$이다.
5. (두 항의 곱) $f(X_1)$의 분산이 있으면 $V_f$의 분산도 있고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(f(X_1)f(X_2)\bigr) = \mathbb{E}(V_f^2), \\
   &\operatorname{Cov}\bigl(f(X_1), f(X_2)\bigr) \\
   &\quad = \operatorname{Var}(V_f) \ge 0
   \end{aligned}
   $$
   이다.
:::

:::english
Let $(X_n)$ be random variables on $(\Omega, \mathcal{F}, P)$, with $\mathcal{E}_n$ and $\mathcal{E}_\infty$ as in the Hewitt–Savage zero–one law. The sequence is **exchangeable** if for every $n$ and every bijection $\sigma$ of $\{1, \dots, n\}$ the vectors $(X_{\sigma(1)}, \dots, X_{\sigma(n)})$ and $(X_1, \dots, X_n)$ have the same law. For Borel $f : \mathbb{R} \to \mathbb{R}$ put $A_n^f = \frac{1}{n}\sum_{i=1}^{n} f(X_i)$ and let $V_f$ be the limit of $(A_n^f)$ where it exists in the reals and $0$ elsewhere. In (2), (3), (5) $(X_n)$ is exchangeable.

1. (i) $(X_n)$ is exchangeable exactly when $P((X_{\sigma(i)}) \in E) = P((X_i) \in E)$ for all finite permutations $\sigma$ and $E \in \mathcal{B}_\infty$. (ii) Independent random variables with the same law are exchangeable. (iii) For an exchangeable sequence and distinct $i_1, \dots, i_k$, the law of $(X_{i_1}, \dots, X_{i_k})$ is that of $(X_1, \dots, X_k)$; if $g : \mathbb{R}^k \to \mathbb{R}$ is Borel, $g(X_1, \dots, X_k)$ is integrable and all $i_j \le n$, then $\mathbb{E}(g(X_{i_1}, \dots, X_{i_k}); A) = \mathbb{E}(g(X_1, \dots, X_k); A)$ for all $A \in \mathcal{E}_n$.
2. If $f(X_1)$ is integrable, $A_n^f$ is an $\mathcal{E}_n$-version of $f(X_1)$ for every $n$.
3. If $f(X_1)$ is integrable, then $A_n^f \to V_f$ almost surely and in L¹, and $V_f$ is an $\mathcal{E}_\infty$-version of $f(X_1)$. In particular $\mathbb{E}(V_f) = \mathbb{E}(f(X_1))$.
4. If the $X_n$ are independent with the same law and $f(X_1)$ is integrable, then $V_f = \mathbb{E}(f(X_1))$ almost surely.
5. If $f(X_1)$ has a variance, so does $V_f$, and $\mathbb{E}(f(X_1)f(X_2)) = \mathbb{E}(V_f^2)$, $\operatorname{Cov}(f(X_1), f(X_2)) = \operatorname{Var}(V_f) \ge 0$.
:::

## 직관

서랍에 여러 동전이 있고 저마다 앞면이 나올 확률이 다릅니다. 하나를 아무렇게나 꺼내 끝없이 던집니다. 던진 결과는 서로 독립이 아닙니다. 앞면이 많이 나오면 꺼낸 동전이 앞면에 치우친 것이라고 짐작하게 되고, 그러면 다음에도 앞면을 기대하게 됩니다. 하지만 몇째로 던졌는지는 아무 뜻이 없습니다. 결과의 차례를 바꾸어도 확률이 같습니다. 이것이 교환가능하다는 말입니다.

이 열에서 앞면의 비율은 어디로 갈까요? 꺼낸 동전의 앞면 확률로 갑니다. 이 값은 미리 정해진 수가 아니라 어느 동전을 꺼냈느냐에 따라 달라지는 확률변수입니다. (3)의 $V_f$가 그것입니다. 독립인 열은 서랍에 동전이 한 종류뿐인 경우이고, 그때 극한은 상수입니다.

증명은 놀랄 만큼 짧은 관찰에서 나옵니다. 처음 $n$개의 차례를 잊고 어떤 값들이 나왔는지만 기억한다고 합시다. 이때 첫 항의 값을 어림하라면 답은 처음 $n$개의 평균입니다. $n$을 키우면 잊는 것이 늘어나므로 평균의 열은 정보가 줄어드는 어림의 열, 곧 역방향 마팅게일입니다.

(5)는 교환가능한 무한 열의 두 항이 음의 상관을 가질 수 없다고 말합니다. 꺼낸 동전이 무엇인지를 함께 가리키고 있기 때문입니다.

## 증명

:::idea
$\mathcal{E}_n$의 사건은 $n$까지의 번호를 바꾸어도 변하지 않으므로 $i \le n$인 $f(X_i)$는 그 위에서 모두 같은 적분을 갖는다. 그 평균 $A_n^f$가 $\mathcal{E}_n$-가측이므로 판이다. 역방향 마팅게일의 수렴 정리를 쓰고, 극한이 $\mathcal{E}_\infty$-가측이라는 것을 직접 확인한다.
:::

:::hint
(1)의 (iii)에서 $\sigma(1) = i_1, \dots, \sigma(k) = i_k$인 $n$까지의 치환을 잡고, 실수열의 함수 $g(x_1, \dots, x_k)\chi_E(x)$의 값을 $(X_i)$와 $(X_{\sigma(i)})$에서 견주라.
:::

:::hint
$V_f$의 값은 처음 몇 항의 차례를 바꾸어도 그대로인가?
:::

:::hint
(5)에서는 $m \le n$일 때 $\mathbb{E}((A_n^f - A_m^f)^2)$을 $\mathbb{E}(f(X_1)^2)$과 $\mathbb{E}(f(X_1)f(X_2))$로 적으라.
:::

:::proof
**(1)** (i) 유한 치환 $\sigma$는 어떤 $m$까지의 치환이고, $n \ge m$이면 $\{1, \dots, n\}$에서 자신으로 가는 전단사를 준다. $(X_n)$이 교환가능하면 모든 $n \ge m$에서 $(X_{\sigma(1)}, \dots, X_{\sigma(n)})$과 $(X_1, \dots, X_n)$의 분포가 같다. $n < m$이면 $m$개의 분포가 같으므로 앞 $n$개의 분포도 같다. [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 (1)에 의해 등식을 얻는다. 거꾸로 $\{1, \dots, n\}$에서 자신으로 가는 전단사를 $n$보다 큰 번호에서는 그대로 두어 유한 치환으로 늘이고, $B \in \mathscr{B}(\mathbb{R}^n)$에 대하여 $E = [B]_n$으로 두면 된다.

(ii) $(X_{\sigma(1)}, \dots, X_{\sigma(n)})$도 독립이고 모든 항이 같은 분포를 가지므로 [[independence-and-product-measures|독립과 곱측도]]의 (4)에 의해 분포가 같다.

(iii) $n$을 모든 $i_j$ 이상으로 잡는다. $i_1, \dots, i_k$가 서로 다르므로 $1 \le j \le k$에서 $\sigma(j) = i_j$인 $n$까지의 치환 $\sigma$가 있다. 앞 $k$개의 분포를 견주면 첫 주장을 얻는다. $E \in \mathcal{S}_n$이고 $A = \{(X_i) \in E\}$라 하자. 실수열 $x$에서의 값이 $h(x) = g(x_1, \dots, x_k)\chi_E(x)$인 함수는 $\mathcal{B}_\infty$-가측이다. (i)에 의해 $(X_i)$와 $(X_{\sigma(i)})$를 $\Omega$에서 $\mathbb{R}^{\mathbb{N}}$으로 가는 가측함수로 보면 분포가 같으므로, [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)에 의해 $h$의 두 값의 기댓값은 같다. $E$는 $\sigma$에 변하지 않으므로 $\chi_E$의 값은 두 열에서 같고
$$
\begin{aligned}
&\mathbb{E}\bigl(g(X_{i_1}, \dots, X_{i_k}); A\bigr) \\
&\quad = \mathbb{E}\bigl(g(X_1, \dots, X_k); A\bigr)
\end{aligned}
$$
이다. $E = \mathbb{R}^{\mathbb{N}}$으로 두면 왼쪽의 확률변수도 적분가능하다. 이 등식을 만족하는 사건 $A$ 전체는 기댓값의 선형성과 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 [[pi-lambda-theorem|λ-계]]이다. $\mathcal{S}_n$은 교집합에 닫혀 있으므로 $E \in \mathcal{S}_n$인 $\{(X_i) \in E\}$ 전체는 $\mathcal{E}_n$을 생성하는 π-계이다. π-λ 정리와 유한 측도의 유일성의 (2)에 의해 모든 $A \in \mathcal{E}_n$에서 등식이 성립한다.

**(2)** 실수열 $x$에서의 값이 $\frac{1}{n}\sum_{i=1}^{n} f(x_i)$인 함수는 $n$까지의 모든 치환에 변하지 않는다. [[hewitt-savage-zero-one-law|휴잇–새비지의 0–1 법칙]]의 (1)에 의해 $A_n^f$는 $\mathcal{E}_n$-가측이다. (1)의 (iii)을 $k = 1$로 쓰면 $i \le n$인 모든 $f(X_i)$는 적분가능하고, $A \in \mathcal{E}_n$에서 $\mathbb{E}(f(X_i); A) = \mathbb{E}(f(X_1); A)$이다. 더해서 $n$으로 나누면 $\mathbb{E}(A_n^f; A) = \mathbb{E}(f(X_1); A)$이다.

**(3)** $(\mathcal{E}_n)$은 줄어드는 부분 σ-대수의 열이다. (2)와 [[backward-martingale-convergence|역방향 마팅게일의 수렴]]의 (1)에 의해 $(A_n^f)$는 $V_f$로 거의 확실히, 그리고 L¹ 수렴하고, 모든 $A \in \bigcap_{n=1}^{\infty} \mathcal{E}_n$에서 $\mathbb{E}(V_f; A) = \mathbb{E}(f(X_1); A)$이다. $\mathcal{E}_\infty$는 이 교집합에 포함되므로 모든 $A \in \mathcal{E}_\infty$에서 이 등식이 성립한다.

남은 것은 $V_f$가 $\mathcal{E}_\infty$-가측이라는 것이다. 실수열 $x$에서 $\bigl(\frac{1}{n}\sum_{i=1}^{n} f(x_i)\bigr)_{n \ge 1}$이 실수로 수렴하면 그 극한, 아니면 $0$을 값으로 하는 함수를 $G$라 하자. [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)에 의해 $G$는 $\mathcal{B}_\infty$-가측이다. $\sigma$가 $m$까지의 치환이면 $n \ge m$인 모든 $n$에서 $x$와 $x \circ \sigma$의 처음 $n$개의 평균이 같으므로 $G(x \circ \sigma) = G(x)$이다. 휴잇–새비지의 0–1 법칙의 (1)에 의해 $V_f = G(X_1, X_2, \dots)$은 $\mathcal{E}_\infty$-가측이다.

**(4)** (1)의 (ii)에 의해 (3)을 쓸 수 있다. 휴잇–새비지의 0–1 법칙의 (4)에 의해 거의 확실히 $V_f = c$인 실수 $c$가 있고, $c = \mathbb{E}(V_f) = \mathbb{E}(f(X_1))$이다.

**(5)** $Z_i = f(X_i)$, $a = \mathbb{E}(Z_1^2)$, $b = \mathbb{E}(Z_1Z_2)$로 두자. (1)의 (iii)에 의해 모든 $i$에서 $\mathbb{E}(Z_i^2) = a$이고 $i \ne j$이면 $\mathbb{E}(Z_iZ_j) = b$이다. $m \le n$이면 $i \le m$, $j \le n$인 쌍 $(i, j)$ 가운데 $i = j$인 것은 $m$개, $i \ne j$인 것은 $mn - m$개이므로
$$
\mathbb{E}(A_m^fA_n^f) = \frac{a}{n} + \Bigl(1 - \frac{1}{n}\Bigr)b
$$
이다. 따라서
$$
\begin{aligned}
&\mathbb{E}\bigl((A_n^f - A_m^f)^2\bigr) \\
&\quad = (a - b)\Bigl(\frac{1}{m} - \frac{1}{n}\Bigr)
\end{aligned}
$$
이고 $(A_n^f)$는 L² 코시 열이다. [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (4)에 의해 이 열은 분산이 있는 어떤 확률변수로 L² 수렴하고 확률수렴한다. 확률공간과 확률변수의 (4)에 의해 그 확률변수는 거의 확실히 $V_f$와 같다. 그러므로 $V_f$의 분산이 있고
$$
\begin{aligned}
\mathbb{E}(V_f^2) &= \lim_{n \to \infty} \mathbb{E}\bigl((A_n^f)^2\bigr) \\
&= \lim_{n \to \infty} \Bigl(\frac{a}{n} + \Bigl(1 - \frac{1}{n}\Bigr)b\Bigr) = b
\end{aligned}
$$
이다. $\mathbb{E}(Z_1) = \mathbb{E}(Z_2) = \mathbb{E}(V_f)$이므로 공분산의 등식이 나온다.
:::

## 예시와 반례

:::example[폴리아 항아리의 색]
[[polya-urn|폴리아 항아리]]에서 빨간 공 하나, 파란 공 하나로 시작합시다. 그 항목의 (2)에 의해 처음 $n$번 뽑은 색이 정해진 차례일 확률은, 빨강이 $k$번이면
$$
\frac{k!\,(n - k)!}{(n + 1)!}
$$
입니다. 나온 횟수에만 달려 있고 차례에는 달려 있지 않습니다. 이 결합분포를 갖는 확률변수열이 주어져 빨강이면 $X_n = 1$, 파랑이면 $X_n = 0$이라 하면 $(X_n)$은 교환가능합니다. $f(x) = x$로 두면 $A_n^f$는 $0, 1/n, \dots, 1$을 모두 같은 확률 $1/(n+1)$로 가지므로, 극한 $V_f$는 $0$과 $1$ 사이에서 고른 분포를 갖습니다. $\mathbb{E}(V_f^2) = 1/3$이고 이것은 처음 두 번 모두 빨강일 확률 $2!\,0!/3!$과 같습니다.
:::

:::example[모든 항이 같은 열]
모든 $n$에서 $X_n = X_1$이면 $(X_n)$은 교환가능하고 $A_n^f = V_f = f(X_1)$입니다. 극한이 상수가 아닐 수 있고, (4)에서 독립이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[바꾸어도 같지만 길게 늘일 수 없는 쌍]
$(X_1, X_2)$가 $(1, 0)$과 $(0, 1)$을 확률 $1/2$씩 가지면 두 번호를 바꾸어도 분포가 같습니다. 그러나 $\operatorname{Cov}(X_1, X_2) = -1/4$이므로 (5)에 의해 교환가능한 무한 열의 처음 두 항일 수 없습니다. 이 항목의 정리는 무한 열에 대한 것입니다.
:::

## 확인 질문

:::check[모든 항이 같은 분포를 갖는 열은 교환가능한가?]
그렇지 않습니다. 동전을 두 번 던져 첫 결과를 $X_1 = X_2$로, 둘째 결과를 $n \ge 3$인 모든 $X_n$으로 두면 모든 항의 분포는 같습니다. 그러나 $(X_1, X_2)$의 두 항은 늘 같고 $(X_1, X_3)$의 두 항은 다를 수 있으므로 (1)의 (iii)에 어긋납니다.
:::

:::check[(3)에서 $V_f$가 $\mathcal{E}_\infty$-가측임을 따로 확인하는 까닭은?]
역방향 마팅게일의 정리가 주는 것은 모든 $\mathcal{E}_n$의 교집합에 대하여 가측이라는 것입니다. $\mathcal{E}_\infty$는 그 교집합에 포함된다는 것만 알고 있으므로, 처음 몇 항의 차례를 바꾸어도 평균의 극한이 그대로라는 것에서 직접 얻었습니다.
:::
